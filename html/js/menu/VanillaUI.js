var VUO_VERSION = '1.5.4';
var VUO_BUILD = 20270101;
var VUO_RELEASES = 'https://github.com/qudeowl/vanilla-ui-overhaul/releases/latest';
var VUO_BUILD_URL = 'https://raw.githubusercontent.com/qudeowl/vanilla-ui-overhaul/main/build.txt';
var vuoUpd = { latest: '', build: 0, lua: null, state: '', cfg: false, ingame: false, el: null, okHide: false, okTimer: 0, failTimer: 0 };

function vuoVerOlder( a, b )
{
	var x = String( a ).split( '.' ), y = String( b ).split( '.' );
	for ( var i = 0; i < Math.max( x.length, y.length ); i++ )
	{
		var p = +x[i] || 0, q = +y[i] || 0;
		if ( p !== q ) return p < q;
	}

	return false;
}

function vuoUpdNewer()
{
	return vuoVerOlder( VUO_VERSION, vuoUpd.latest ) || vuoUpd.build > VUO_BUILD;
}

function vuoUpdKey()
{
	return vuoVerOlder( VUO_VERSION, vuoUpd.latest ) ? vuoUpd.latest : VUO_VERSION + '@' + vuoUpd.build;
}

function vuoBuildDate( b )
{
	var d = new Date( Math.floor( b / 10000 ), Math.floor( b / 100 ) % 100 - 1, b % 100 ), l = vuoNavLang();
	try
	{
		return d.toLocaleDateString( l === 'en-pt' ? 'en' : l, { day: 'numeric', month: 'short' } );
	}
	catch ( e )
	{
		return String( b ).replace( /^(\d{4})(\d\d)(\d\d)$/, '$1-$2-$3' );
	}
}

function vuoUpdLabel()
{
	return vuoVerOlder( VUO_VERSION, vuoUpd.latest ) ? 'v' + vuoUpd.latest : 'v' + VUO_VERSION + ' - ' + vuoBuildDate( vuoUpd.build );
}

window.vuoSetBuild = function( t )
{
	var p = String( t || '' ).trim().split( /\s+/ );
	if ( p[0] === VUO_VERSION && /^\d{8}$/.test( p[1] || '' ) ) vuoUpd.build = +p[1];
};

window.vuoSetLatest = function( v )
{
	v = String( v || '' );
	if ( !/^\d+(\.\d+)*$/.test( v ) ) return;
	vuoUpd.latest = v;
	vuoUpd.state = vuoUpdNewer() ? 'new' : 'ok';
	clearTimeout( vuoUpd.failTimer );
};

function vuoUpdCheck()
{
	if ( vuoUpd.state === 'checking' ) return;
	vuoUpd.state = 'checking';
	clearTimeout( vuoUpd.failTimer );
	vuoUpd.failTimer = setTimeout( function()
	{
		if ( vuoUpd.state === 'checking' ) vuoUpd.state = 'fail';
	}, 10000 );

	var fallback = function() { vuoRun( 'if VUO_FetchLatest then VUO_FetchLatest() end' ); };
	if ( typeof fetch !== 'function' ) return fallback();
	var fromBuild = function()
	{
		return fetch( VUO_BUILD_URL, { cache: 'no-store' } )
			.then( function( r )
			{
				if ( !r.ok ) throw r.status;
				return r.text();
			} )
			.then( function( t )
			{
				var b = String( t || '' ).match( /^\s*(\d+(?:\.\d+)+)\s+\d{8}/ );
				if ( !b ) throw 0;
				vuoSetBuild( t );
				vuoSetLatest( b[1] );
			} );
	};

	fetch( 'https://api.github.com/repos/qudeowl/vanilla-ui-overhaul/releases/latest', { cache: 'no-store' } )
		.then( function( r )
		{
			if ( !r.ok ) throw r.status;
			return r.json();
		} )
		.then( function( j )
		{
			var m = String( ( j && j.tag_name ) || '' ).match( /\d+(?:\.\d+)+/ );
			if ( !m ) throw 0;
			return fetch( VUO_BUILD_URL, { cache: 'no-store' } )
				.then( function( r ) { return r.ok ? r.text() : ''; } )
				.catch ( function() { return ''; } )
				.then( function( t )
				{
					vuoSetBuild( t );
					vuoSetLatest( m[0] );
				} );
		} )
		.catch ( function() { return fromBuild().catch ( fallback ); } );
}

setTimeout( vuoUpdCheck, 2000 );
function vuoUpdBuild()
{
	if ( vuoUpd.el ) return vuoUpd.el;
	var d = document.createElement( 'div' );
	d.id = 'vuo_update';
	d.innerHTML =
		'<div class="vuo-upd-head"><span class="vuo-upd-cap vuo-upd-new" data-l="upd_available">Update available</span>' +
			'<span class="vuo-upd-cap vuo-upd-cur" data-l="upd_uptodate">Up to date</span>' +
			'<span class="vuo-upd-cap vuo-upd-luax" data-l="lua_missing_cap">Not fully loaded</span>' +
			'<span class="vuo-upd-cap vuo-upd-livex" data-l="cap_livebg">Live background</span><span id="vuo_upd_close" class="vuo-st-close">' +
			vuoMpIco( 'close' ) + '</span></div>' +
		'<div class="vuo-upd-title">Vanilla UI+ <span id="vuo_upd_ver"></span></div>' +
		'<div class="vuo-upd-sub vuo-upd-new"><span data-l="upd_installed">Installed</span>: <span id="vuo_upd_inst"></span></div>' +
		'<div class="vuo-upd-sub vuo-upd-cur" data-l="upd_latest_msg">You’re using the latest version.</div>' +
		'<div class="vuo-upd-sub vuo-upd-luax" data-l="lua_missing">Run the installer again and pick 2. Update.</div>' +
		'<div class="vuo-upd-sub vuo-upd-livex" data-l="livebg_auto">The game closed before the live background finished loading, so it was turned off. You can turn it on again in Settings.</div>' +
		'<div class="vuo-upd-actions"><span id="vuo_upd_get" class="vuo-upd-get vuo-upd-new" data-l="upd_download">Download</span>' +
			'<span id="vuo_upd_fix" class="vuo-upd-get vuo-upd-luax" data-l="upd_download">Download</span>' +
			'<span id="vuo_upd_notes" class="vuo-st-link" data-l="upd_whatsnew">What’s new</span></div>';

	document.body.appendChild( d );
	vuoUpd.el = d;
	vuoPanelSounds( d, '.vuo-upd-get,.vuo-st-link,.vuo-st-close', '.vuo-upd-get,.vuo-st-link' );
	vuoEl( 'vuo_upd_close' ).addEventListener( 'click', function()
	{
		vuoUiPlay( 'back' );
		if ( d.classList.contains( 'vuo-upd-live' ) ) vuoCfg.liveBgAuto = false;
		else if ( d.classList.contains( 'vuo-upd-lua' ) ) vuoCfg.luaSeen = VUO_VERSION + '@' + VUO_BUILD;
		else if ( vuoUpdNewer() ) vuoCfg.updSeen = vuoUpdKey();
		else vuoCfg.updOk = VUO_VERSION + '@' + VUO_BUILD;

		vuoSaveCfg();
	} );

	vuoEl( 'vuo_upd_get' ).addEventListener( 'click', function() { vuoOpenURL( VUO_RELEASES ); } );
	vuoEl( 'vuo_upd_fix' ).addEventListener( 'click', function() { vuoOpenURL( VUO_RELEASES ); } );
	vuoEl( 'vuo_upd_notes' ).addEventListener( 'click', function()
	{
		vuoOpenURL( 'https://steamcommunity.com/sharedfiles/filedetails/changelog/3737107792' );
	} );

	vuoLocApply();
	return d;
}

function vuoUpdStatus()
{
	var s = vuoEl( 'vuo_st_updstate' );
	if ( !s ) return;
	var st = vuoUpd.state;
	var t = st === 'checking' ? vuoT( 'upd_checking' ) : st === 'ok' ? vuoT( 'upd_uptodate' ) :
		st === 'new' ? vuoT( 'upd_available' ) + ' - ' + vuoUpdLabel() : st === 'fail' ? vuoT( 'upd_failed' ) : '';
	if ( s.textContent !== t ) s.textContent = t;
	if ( s.getAttribute( 'data-s' ) !== st ) s.setAttribute( 'data-s', st );
	var b = vuoEl( 'vuo_st_updcheck' );
	if ( b ) b.classList.toggle( 'vuo-busy', st === 'checking' );
}

function vuoOtherPanelOpen()
{
	if ( window.vuoProblemsOpen || window.vuoNewsOpen ) return true;
	var p = document.querySelectorAll( 'ul.popup' );
	for ( var i = 0; i < p.length; i++ )
	{
		if ( getComputedStyle( p[i] ).display !== 'none' ) return true;
	}

	return false;
}

function vuoUpdTick( onMain )
{
	vuoUpdStatus();
	var u = vuoUpd, lost = u.lua === false && vuoCfg.luaSeen !== VUO_VERSION + '@' + VUO_BUILD, live = !lost && !!vuoCfg.liveBgAuto, newer = !lost &&
		!live && u.latest !== '' && vuoUpdNewer();
	var shown = lost || live || ( newer ? ( vuoUpdKey() !== vuoCfg.updSeen ) : ( u.latest !== '' && !u.okHide && VUO_VERSION + '@' +
		VUO_BUILD !== vuoCfg.updOk ) );
	var on = onMain && u.cfg && !u.ingame && !vuoSt.open && !vuoMusic.open && !vuoOtherPanelOpen() && shown;
	if ( !on && !u.el ) return;
	var d = vuoUpdBuild();
	if ( on )
	{
		var bld = newer && !vuoVerOlder( VUO_VERSION, u.latest );
		var ver = newer ? vuoUpdLabel() : 'v' + VUO_VERSION, v = vuoEl( 'vuo_upd_ver' );
		if ( v.textContent !== ver ) v.textContent = ver;
		var inst = 'v' + VUO_VERSION + ( bld ? ' - ' + vuoBuildDate( VUO_BUILD ) : '' ), iv = vuoEl( 'vuo_upd_inst' );
		if ( iv.textContent !== inst ) iv.textContent = inst;
		d.classList.toggle( 'vuo-upd-lua', lost );
		d.classList.toggle( 'vuo-upd-live', live );
		d.classList.toggle( 'vuo-upd-ok', !lost && !live && !newer );
		if ( !lost && !live && !newer && !u.okTimer ) u.okTimer = setTimeout( function() { u.okHide = true; }, 8000 );
		vuoPositionPanel( d, vuoSt.btn );
	}

	d.classList.toggle( 'vuo-open', on );
}

window.vuoApplySettings = function( s )
{
	vuoUpd.cfg = true;
	if ( s )
	{
		for ( var k in vuoCfg )
		{
			if ( s[k] !== undefined ) vuoCfg[k] = s[k];
		}

		if ( s.menuLayout === undefined ) vuoCfg.menuLayout = 'centered';
		if ( s.hoverBar === undefined ) vuoCfg.hoverBar = true;
		if ( s.menuAlign === undefined ) vuoCfg.menuAlign = vuoDefaultAlign();
		if ( s.loLogoAlign === undefined && s.menuAlign ) vuoCfg.loLogoAlign = s.menuAlign;
		if ( vuoCfg.accentBlue === '35,135,237' )
		{
			vuoCfg.accentBlue = '17,148,240';
			if ( vuoCfg.oneColor ) vuoCfg.accentGreen = vuoCfg.accentBlue;
		}

		if ( !s.cfgV && s.menuShade === true ) vuoCfg.menuShade = null;
		if ( +s.loNavX || +s.loNavY )
		{
			[ 'navPb', 'navGm', 'navGt' ].forEach( function( b )
			{
				vuoCfg[ b + 'X' ] = Math.round( ( +s[ b + 'X' ] || 0 ) + ( +s.loNavX || 0 ) );
				vuoCfg[ b + 'Y' ] = Math.round( ( +s[ b + 'Y' ] || 0 ) + ( +s.loNavY || 0 ) );
			} );
		}
	}

	if ( !Array.isArray( vuoCfg.bgOn ) ) vuoCfg.bgOn = [];
	if ( vuoCfg.bgOn.some( function( u ) { return /\.mp4$/i.test( String( u || '' ).split( '?' )[0] ); } ) )
		vuoCfg.bgOn = vuoCfg.bgOn.filter( function( u )
		{
			return !/\.mp4$/i.test( String( u || '' ).split( '?' )[0] );
		} );

	vuoBgPrune();
	if ( vuoCfg.bgOn.length > 1 && vuoCfg.bgOn.some( vuoIsVideo ) )
		vuoCfg.bgOn = [ vuoCfg.bgOn.filter( vuoIsVideo )[0] ];
	if ( vuoCfg.liveBg && vuoCfg.bgOn.some( vuoIsVideo ) ) vuoCfg.liveBg = false;
	if ( vuoCfg.bgOn.length === 0 && vuoCfg.bg )
	{
		vuoCfg.bgOn = [ vuoCfg.bg ];
		vuoCfg.bg = '';
	}

	if ( !vuoSt.built ) vuoStBuild();
	vuoMusic.shuffle = !!vuoCfg.shuffle;
	vuoMusic.repeat = vuoCfg.repeat || 'off';
	vuoMusic.disabled = vuoCfg.disabled || [];
	if ( vuoCfg.vol != null )
	{
		vuoMusic.vol = vuoCfg.vol;
		if ( vuoMusic.players )
		{
			try
			{
				vuoMusic.players[0].volume = vuoCfg.vol;
				vuoMusic.players[1].volume = vuoCfg.vol;
			}
			catch ( e ) {}
		}

		vuoVolUi();
	}

	vuoApplyAll();
	vuoMusicSyncState();
	vuoMusicRenderList();
	vuoStSync();
	vuoSyncPush();
	if ( !vuoSt._clampInit )
	{
		vuoSt._clampInit = true;
		setTimeout( function()
		{
			vuoClampAll();
			vuoStSync();
			vuoSaveCfg();
		}, 1300 );
	}

	if ( vuoCfg.autoplay && vuoCfg.music && vuoMusic.audio && vuoMusic.tracks.length && vuoMusic.idx < 0 )
	{
		var fe = vuoRandomEnabled();
		if ( fe >= 0 ) vuoMusicLoad( fe, true );
	}
};

function vuoRequestCfg()
{
	if ( vuoUpd.cfg ) return;
	vuoRun( "local r=cookie.GetString('vuo_settings') if not r or r=='' then r=file.Read('vuo_settings.txt','DATA') end if IsValid(pnlMainMenu) then pnlMainMenu:Call('if(window.vuoApplySettings){vuoApplySettings('..((r and r~='') and ('JSON.parse(\"'..string.JavascriptSafe(r)..'\")') or 'null')..');}') end" );
}

setTimeout( vuoRequestCfg, 3000 );
setTimeout( vuoRequestCfg, 7000 );
window.vuoLuaOk = function() { vuoUpd.lua = true; };
function vuoLuaCheck()
{
	if ( vuoUpd.lua ) return;
	vuoRun( "if VUO_LiveBGRefresh and IsValid(pnlMainMenu) then pnlMainMenu:Call('if(window.vuoLuaOk){vuoLuaOk();}') end" );
}

var vuoNoThumb = { got: false, t: null };
window.vuoSetNoThumbs = function( list )
{
	vuoNoThumb.got = true;
	var st = document.getElementById( 'vuo_nothumb' );
	if ( !st )
	{
		st = document.createElement( 'style' );
		st.id = 'vuo_nothumb';
		document.head.appendChild( st );
	}

	var sel = ( list || [] ).map( function( n )
	{
		return 'UL.category LI.mapicon IMG.thumbnail[src="asset://mapimage/' + String( n ).replace( /["\\]/g, '\\$&' ) + '"]';
	} );

	st.textContent = sel.length ? sel.join( ',' ) +
		'{object-position:-999px 0 !important;background:var(--vuo-nothumb) center / 44px no-repeat,rgba(255,255,255,0.08) !important;}' : '';
};

function vuoAskThumbs()
{
	clearTimeout( vuoNoThumb.t );
	vuoNoThumb.t = setTimeout( function() { vuoRun( 'if VUO_MapThumbs then VUO_MapThumbs() end' ); }, 250 );
}

if ( typeof window.UpdateMaps === 'function' )
{
	var vuoMapsOrig = window.UpdateMaps;
	window.UpdateMaps = function( m )
	{
		vuoMapsOrig( m );
		vuoAskThumbs();
	};
}

window.addEventListener( 'hashchange', function()
{
	if ( !vuoNoThumb.got && location.hash.indexOf( '#/newgame' ) === 0 ) vuoAskThumbs();
} );

setTimeout( vuoAskThumbs, 2500 );
setTimeout( vuoLuaCheck, 3000 );
setTimeout( vuoLuaCheck, 8000 );
setTimeout( function()
{
	if ( !vuoUpd.lua && vuoHasLua() ) vuoUpd.lua = false;
}, 12000 );

( function()
{
	function process()
	{
		var items = document.querySelectorAll( '.news_item' );
		for ( var i = 0; i < items.length; i++ ) styleNewsItem( items[i] );
		var newsDivs = document.querySelectorAll( '.news' );
		for ( var i = 0; i < newsDivs.length; i++ )
		{
			vuoNewsButtonSounds( newsDivs[i] );
		}

		vuoLangLabels();
		initNewsBtn();
		positionNewsBtn();
		if ( !vuoMusic.built ) vuoMusicBuild();
		if ( !vuoSt.built ) vuoStBuild();
	}

	( function()
	{
		var navbar = document.getElementById( 'NavBar' );
		if ( !navbar || navbar._vuoSoundDone ) return;
		navbar._vuoSoundDone = true;
		navbar.addEventListener( 'mouseenter', function( e )
		{
			var el = e.target;
			while ( el && el !== navbar )
			{
				if ( el.classList && ( el.classList.contains( 'button' ) || el.classList.contains( 'smallicon' ) ||
					el.classList.contains( 'bigicon' ) ) )
				{
					vuoUiPlay( 'focus' );
					return;
				}

				el = el.parentElement;
			}
		}, true );

		navbar.addEventListener( 'click', function( e )
		{
			var el = e.target;
			while ( el && el !== navbar )
			{
				if ( el.classList && ( el.classList.contains( 'button' ) || el.classList.contains( 'smallicon' ) ||
					el.classList.contains( 'bigicon' ) ) )
				{
					if ( ( el.getAttribute( 'ng-click' ) || '' ) === 'ToggleProblems()' )
					{
						if ( window.vuoProblemsOpen )
						{
							vuoProblemsClose();
							e.stopPropagation();
							e.preventDefault();
						}
						else
						{
							vuoCloseTopPanels( 'problems' );
							window.vuoProblemsOpen = true;
						}

						return;
					}

					if ( vuoHasLua() ) lua.PlaySound( 'garrysmod/ui_click.wav' );
					return;
				}

				el = el.parentElement;
			}
		}, true );
	} )();

	document.addEventListener( 'focusin', function( e )
	{
		var el = e.target;
		while ( el && el.classList )
		{
			if ( el.classList.contains( 'gamemode_list' ) ||
				el.classList.contains( 'language_list' ) ||
				el.classList.contains( 'games_list' ) )
			{
				if ( e.target && e.target.blur ) e.target.blur();
				return;
			}

			el = el.parentElement;
		}
	}, true );

	var observer = new MutationObserver( process );
	observer.observe( document.body, { childList: true, subtree: true } );

	setTimeout( process, 300 );
	setTimeout( process, 1000 );
	setTimeout( process, 2500 );
	setTimeout( function() { newsAutoPlay.start(); }, 3000 );
} )();
