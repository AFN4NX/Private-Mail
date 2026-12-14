<?php
declare(strict_types=1);
require_once __DIR__.'/../bootstrap.php';
Auth::require();

$domains=MailboxRegistry::activeDomains();

function randomLocalPart(int $length=8): string {
    $words=['frost','nova','orbit','pixel','ember','lunar','swift','cobalt','mint','echo','raven','cloud','maple','drift','vivid','spark','atlas','velvet','stone','wave'];
    return $words[random_int(0,count($words)-1)].random_int(10,99);
}
function validLocal(string $local): bool { return (bool)preg_match('/^[a-z0-9](?:[a-z0-9._-]{0,62}[a-z0-9])?$/i',$local); }
function validDomain(string $domain,array $domains): bool { return in_array(strtolower($domain),$domains,true); }

if($_SERVER['REQUEST_METHOD']==='GET'){
    $sort=(string)($_GET['sort']??'new'); $search=trim((string)($_GET['search']??''));
    $items=Database::aliases(in_array($sort,['new','old','az','za','domain'],true)?$sort:'new');
    if($search!=='') $items=array_values(array_filter($items,fn($a)=>stripos($a['email'],$search)!==false||stripos($a['domain'],$search)!==false));
    Security::json(['ok'=>true,'domains'=>$domains,'aliases'=>$items,'count'=>count($items),'total'=>Database::aliasCount()]);
}
if($_SERVER['REQUEST_METHOD']!=='POST')Security::json(['ok'=>false,'error'=>'Method not allowed.'],405);
if(!Security::verifyCsrf($_POST['_csrf']??null)) Security::json(['ok'=>false,'error'=>'Security check failed. Refresh the page and try again.'],419);
$action=(string)($_POST['action']??'');
try{
    if($action==='create'){
        $domain=strtolower(trim((string)($_POST['domain']??'')));
        $local=strtolower(trim((string)($_POST['local_part']??'')));
        if(!validDomain($domain,$domains)) throw new InvalidArgumentException('Please select a valid configured domain.');
        if(!validLocal($local)||str_contains($local,'..')) throw new InvalidArgumentException('Use 1–64 letters, numbers, dots, hyphens or underscores.');
        $email=$local.'@'.$domain;
        if(Database::aliasExists($email)) throw new InvalidArgumentException('That alias already exists. Try another one.');
        $alias=Database::createAlias($email,$local,$domain);
        Security::json(['ok'=>true,'alias'=>$alias]);
    }
    if($action==='bulk_create'){
        $domain=strtolower(trim((string)($_POST['domain']??'')));$count=max(1,min(50,(int)($_POST['count']??1)));
        if(!validDomain($domain,$domains))throw new InvalidArgumentException('Please select a valid configured domain.');
        $custom=$_POST['addresses']??[];if(!is_array($custom))$custom=[];$custom=array_values(array_filter(array_map(fn($v)=>strtolower(trim((string)$v)),$custom),fn($v)=>$v!==''));if($custom&&count($custom)!==$count)throw new InvalidArgumentException('Provide exactly the requested number of addresses.');$targets=[];$seen=[];foreach($custom as $entry){$parts=explode('@',$entry);if(count($parts)===1){$local=$parts[0];$targetDomain=$domain;}elseif(count($parts)===2){[$local,$targetDomain]=$parts;}else throw new InvalidArgumentException('Enter each custom address as username or username@domain.com.');$targetDomain=strtolower($targetDomain);if(!validLocal($local)||str_contains($local,'..')||!validDomain($targetDomain,$domains))throw new InvalidArgumentException('A username or domain is invalid or unavailable.');$email=$local.'@'.$targetDomain;if(isset($seen[$email])||Database::aliasExists($email))throw new InvalidArgumentException('A custom address is duplicated or already exists.');$seen[$email]=true;$targets[]=[$local,$targetDomain];}
        $created=[];$db=Database::connection();$db->beginTransaction();
        try{for($i=0;$i<$count;$i++){for($attempt=0;$attempt<15;$attempt++){$local=$targets[$i][0]??randomLocalPart();$targetDomain=$targets[$i][1]??$domain;$email=$local.'@'.$targetDomain;if(Database::aliasExists($email)){if($custom)throw new InvalidArgumentException('A custom address already exists.');continue;}try{$created[]=Database::createAlias($email,$local,$targetDomain);break;}catch(PDOException $e){if($custom||$attempt===14)throw $e;}}} $db->commit();}catch(Throwable $e){if($db->inTransaction())$db->rollBack();throw $e;}
        Security::json(['ok'=>true,'aliases'=>$created]);
    }
    if($action==='delete'){
        $id=(int)($_POST['id']??0); if($id<1||!Database::deleteAlias($id)) throw new InvalidArgumentException('Alias not found.');
        Security::json(['ok'=>true]);
    }
    Security::json(['ok'=>false,'error'=>'Unknown action.'],400);
}catch(Throwable $e){ Security::json(['ok'=>false,'error'=>$e instanceof PDOException&&$e->getCode()==='23000'?'That alias already exists.':($e instanceof InvalidArgumentException?$e->getMessage():'Unable to update aliases.')],400); }
