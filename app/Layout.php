<?php
declare(strict_types=1);
function layoutIcon(string $name):string{
 $paths=[
  'mailplus'=>'<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path stroke-dasharray="32 0" d="M19 16v6"></path><path stroke-dasharray="32 0" d="M16 19h6"></path>',
  'at'=>'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
  'lock'=>'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'inbox'=>'<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"></polyline><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  'copy'=>'<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  'trash'=>'<path d="M10 11v3.123"/><path d="M12 22c0-1.333.84-2.382 2.31-2.667 1.1-.213 2.236-.889 2.69-1.333"/><path d="M14 11h.01"/><path d="M17 22a4 4 0 0 1-.847-7.91c2.723-.587 3.621-.885 4.568-1.996a.253.253 0 0 1 .426.053c.46 1.067.853 2.459.853 4.353 0 3-2.239 5.5-5 5.5"></path><path d="M19 6v2.483"/><path d="M3 6h18"/><path d="M8 22H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  'source'=>'<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
  'check'=>'<path d="M20 6 9 17l-5-5"/>',
  'mail-check'=>'<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path stroke-dasharray="32 0" d="m16 19 2 2 4-4"></path>',
  'empty-address'=>'<path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"/><polyline points="15,9 18,9 18,11"/><path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2"/><line x1="6" x2="7" y1="10" y2="10"/>',
  'sun'=>'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  'moon'=>'<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  'mail'=>'<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
  'address'=>'<path d="M16 2v2"/><path d="M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/><path d="M8 2v2"/><circle cx="12" cy="11" r="3"/><rect x="3" y="4" width="18" height="18" rx="2"/>',
  'settings'=>'<path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle>',
  'shuffle'=>'<path d="m18 14 4 4-4 4"/><path d="m18 2 4 4-4 4"/><path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"/><path d="M2 6h1.972a4 4 0 0 1 3.6 2.2"/><path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"/>',
  'plus'=>'<path d="M5 12h14"/><path d="M12 5v14"/>',
  'search'=>'<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"></circle>',
  'refresh'=>'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  'arrow'=>'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'close'=>'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><line x1="15" x2="9" y1="9" y2="15"></line><line x1="9" x2="15" y1="9" y2="15"></line>',
  'close-circle'=>'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><line x1="15" x2="9" y1="9" y2="15"></line><line x1="9" x2="15" y1="9" y2="15"></line>',
  'plain-close'=>'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  'badge-x'=>'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><line x1="15" x2="9" y1="9" y2="15"></line><line x1="9" x2="15" y1="9" y2="15"></line>',
  'all-addresses'=>'<path d="M17 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 1-1.732"/><path d="m22 5.5-6.419 4.179a2 2 0 0 1-2.162 0L7 5.5"/><rect x="7" y="3" width="15" height="12" rx="2"></rect>',
  'all-inboxes'=>'<path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z"/><polyline points="15,9 18,9 18,11"></polyline><path d="M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2"/><line x1="6" x2="7" y1="10" y2="10"/>',
  'open-inbox'=>'<path d="M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/><path d="M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><circle cx="18" cy="18" r="3"></circle><path d="m22 22-1.5-1.5"/>',
 ];
 $safe=preg_replace('/[^a-z0-9-]/','',$name);
 return '<svg class="pm-icon pm-icon-'.$safe.'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'.($paths[$name]??$paths['mail']).'</svg>';
}
function renderSidebar(string $page,string $alias='',string $selectedAddress=''):void{
 $items=Database::aliases('new');
 $highlight=$selectedAddress!==''?$selectedAddress:$alias;
 if($highlight!==''){
  foreach($items as $key=>$item){
   if(strcasecmp($highlight,(string)$item['email'])===0){
    unset($items[$key]);array_unshift($items,$item);break;
   }
  }
 }
 ?>
 <aside class="sidebar premium-sidebar address-only-panel" id="mailSidebar" aria-label="Email addresses">
 <div class="address-panel-heading"><span class="address-panel-symbol"><?=layoutIcon('address')?></span><strong>Your addresses</strong><a href="/aliases.php?create=1" class="panel-add-address" aria-label="Create an address"><?=layoutIcon('mailplus')?></a><button class="drawer-close" id="closeAddressDrawer" type="button" aria-label="Close addresses"><?=layoutIcon('close-circle')?></button></div>
 <div class="sidebar-search"><?=layoutIcon('search')?><input id="emailSearch" aria-label="Filter addresses" placeholder="Find an address…" autocomplete="off"></div>
 <a class="sidebar-email sidebar-all-addresses <?=$highlight===''?'selected':''?>" href="/" <?=$highlight===''?'aria-current="page"':''?>><span class="alias-row-icon"><?=layoutIcon('all-addresses')?></span><span>All addresses</span></a>
 <div class="sidebar-aliases" id="sidebarAliases">
 <?php foreach($items as $a):$email=(string)$a['email'];$selected=strcasecmp($highlight,$email)===0;?><div class="sidebar-email-row <?=$selected?'selected':''?>" data-email="<?=Security::e(strtolower($email))?>"><a class="sidebar-email" href="/?inbox=<?=(int)$a['id']?>" title="<?=Security::e($email)?>" <?=$selected?'aria-current="true"':''?>><span class="alias-row-icon"><?=layoutIcon('mail')?></span><span><?=Security::e($email)?></span></a><button class="sidebar-copy" type="button" data-copy-email="<?=Security::e($email)?>" aria-label="Copy <?=Security::e($email)?>" title="Copy email address"><?=layoutIcon('copy')?></button></div><?php endforeach;?>
 <?php if(!$items):?><p class="sidebar-empty"><span class="sidebar-empty-icon"><?=layoutIcon('empty-address')?></span><span>No addresses yet.</span></p><?php endif;?>
 </div>
 </aside><button class="drawer-scrim" id="addressScrim" type="button" aria-label="Close address menu" hidden></button>
 <?php
}
function renderTopbar(string $page):void{
 $label=match($page){'aliases.php'=>'Addresses','settings.php'=>'Settings','sessions.php'=>'Active sessions',default=>'Inbox'};
 ?>
 <header class="topbar premium-topbar"><div class="header-identity"><a class="header-brand" href="/" aria-label="PrivateMail inbox"><span class="header-logo"><?=layoutIcon('mail')?></span><strong>PrivateMail<span>.</span></strong></a><span class="header-page-name"><?=$label?></span></div><nav class="desktop-page-nav" aria-label="Main navigation"><?php foreach([['index.php','/','Inbox','inbox'],['aliases.php','/aliases.php','Addresses','address'],['settings.php','/settings.php','Settings','settings']] as [$file,$url,$title,$icon]):?><a href="<?=$url?>" class="<?=$page===$file?'active':''?>" <?=$page===$file?'aria-current="page"':''?>><?=layoutIcon($icon)?><span><?=$title?></span></a><?php endforeach;?></nav><div class="premium-top-actions"><button id="toggleAddressDrawer" class="header-tool mobile-address-button" type="button" aria-label="Open addresses" aria-expanded="false" aria-controls="mailSidebar"><?=layoutIcon('address')?></button><details class="account-menu"><summary class="header-avatar" aria-label="Account menu">ME</summary><div class="account-menu-panel"><span class="account-menu-heading">Your account</span><a href="/sessions.php"><?=layoutIcon('lock')?><span>Active sessions</span></a><a href="/logout.php"><?=layoutIcon('arrow')?><span>Sign out</span></a></div></details></div></header>
 <?php
}

function settingDropdown(string $name,string $value,array $options):void{ ?>
<details class="setting-dropdown"><summary aria-label="<?=Security::e(ucwords(str_replace('_',' ',$name)))?>"><span class="dropdown-value"><?=Security::e($options[$value]??reset($options))?></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></summary><input type="hidden" name="<?=Security::e($name)?>" value="<?=Security::e($value)?>"><div class="settings-options" role="group" aria-label="<?=Security::e($name)?>"><?php foreach($options as $key=>$label):?><button type="button" data-option="<?=Security::e((string)$key)?>" aria-pressed="<?=$key==$value?'true':'false'?>"><span><?=Security::e($label)?></span><span class="option-check" aria-hidden="true">✓</span></button><?php endforeach;?></div></details>
<?php }
