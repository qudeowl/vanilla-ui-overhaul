function vuoIcon( name )
{
	return '<span class="vuo-navicon vuo-navicon-' + name + '"></span>';
}

var VUO_MP_ICONS = {
	close: '<path d="M4 4l8 8M12 4l-8 8"/>',
	music: '<path d="M6.2 11.6V4.1l7-1.6v7.6"/><circle cx="4.6" cy="11.8" r="1.7"/><circle cx="11.6" cy="10.3" r="1.7"/>',
	play: '<path d="M5.2 3.3v9.4a.7.7 0 0 0 1.07.6l7.1-4.7a.7.7 0 0 0 0-1.2l-7.1-4.7a.7.7 0 0 0-1.07.6z"/>',
	pause: '<path d="M5.5 3.5v9M10.5 3.5v9"/>',
	prev: '<path d="M3.5 3.5v9"/><path d="M12.5 4.1v7.8a.6.6 0 0 1-.94.5L6.2 8.5a.6.6 0 0 1 0-1l5.36-3.9a.6.6 0 0 1 .94.5z"/>',
	next: '<path d="M12.5 3.5v9"/><path d="M3.5 4.1v7.8a.6.6 0 0 0 .94.5L9.8 8.5a.6.6 0 0 0 0-1L4.44 3.6a.6.6 0 0 0-.94.5z"/>',
	vol: '<path d="M2.5 6.1h2.3L8 3.4v9.2L4.8 9.9H2.5z"/><path class="vuo-w1" d="M10.6 6.2a2.5 2.5 0 0 1 0 3.6"/>' +
		'<path class="vuo-w2" d="M12.5 4.4a5 5 0 0 1 0 7.2"/><path class="vuo-wx" d="M10.8 6.2l3.4 3.6M14.2 6.2l-3.4 3.6"/>',
	shuffle: '<path d="M2 4.6h2.1c1.3 0 2.1.6 2.8 1.7l2.2 3.4c.7 1.1 1.5 1.7 2.8 1.7H14"/>' +
		'<path d="M2 11.4h2.1c.8 0 1.4-.2 1.9-.6M10 5.2c.5-.4 1.1-.6 1.9-.6H14"/><path d="M12.3 2.9L14 4.6l-1.7 1.7M12.3 9.7L14 11.4l-1.7 1.7"/>',
	repeat: '<path d="M11.4 1.8l1.9 1.9-1.9 1.9"/><path d="M2.7 7.2v-.7a2.8 2.8 0 0 1 2.8-2.8h7.8"/>' +
		'<path d="M4.6 14.2l-1.9-1.9 1.9-1.9"/><path d="M13.3 8.8v.7a2.8 2.8 0 0 1-2.8 2.8H2.7"/><path class="vuo-one" d="M7.3 7.1l1-.7v3.2"/>',
	expand: '<path d="M6 2.5H3.5a1 1 0 0 0-1 1V6M10 2.5h2.5a1 1 0 0 1 1 1V6M6 13.5H3.5a1 1 0 0 1-1-1V10M10 13.5h2.5a1 1 0 0 0 1-1V10"/>',
	crossfade: '<circle cx="5.9" cy="8" r="3.9"/><circle cx="10.1" cy="8" r="3.9"/>',
	search: '<circle cx="7" cy="7" r="4.3"/><path d="M10.2 10.2l3.3 3.3"/>',
	yt: '<rect x="1.8" y="3.4" width="12.4" height="9.2" rx="2.6"/><path d="M6.7 6.1v3.8L9.9 8z"/>'
};

function vuoMpIco( name )
{
	return '<span class="vuo-mpi vuo-mpi-' + name + '">' +
		'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
		VUO_MP_ICONS[name] + '</svg></span>';
}

function vuoFmt( t )
{
	if ( !isFinite( t ) ) return '0:00';
	var m = Math.floor( t / 60 ), s = Math.floor( t % 60 );
	return m + ':' + ( s < 10 ? '0' : '' ) + s;
}

function vuoEl( id )
{
	return document.getElementById( id );
}

var vuoZoom = 1, vuoRectK = 1, vuoEvtK = 1, VUO_SCALES = [ 0, 0.75, 0.9, 1, 1.1, 1.25, 1.5, 1.75, 2 ];
function vuoAutoScale()
{
	var h = window.innerHeight || 1080;
	return Math.max( 1, Math.min( 2, Math.round( h / 1080 * 20 ) / 20 ) );
}

function vuoScaleValue()
{
	var s = +vuoCfg.uiScale || 0;
	return s > 0 ? Math.max( 0.75, Math.min( 2, s ) ) : vuoAutoScale();
}

function vuoMeasureZoom()
{
	vuoRectK = 1;
	vuoEvtK = 1;
	if ( vuoZoom === 1 || !document.body ) return;
	var p = document.createElement( 'div' );
	p.style.cssText = 'position:fixed;left:100px;top:100px;width:20px;height:20px;opacity:0;z-index:2147483647;pointer-events:auto;';
	document.body.appendChild( p );
	var l = p.getBoundingClientRect().left;
	if ( l > 0 ) vuoRectK = l / 100;
	if ( document.elementFromPoint( 110 * vuoZoom, 110 * vuoZoom ) === p ) vuoEvtK = vuoZoom;
	else if ( document.elementFromPoint( 110, 110 ) !== p ) vuoEvtK = vuoZoom;
	document.body.removeChild( p );
}

function vuoApplyScale()
{
	var z = vuoScaleValue(), root = document.documentElement;
	vuoZoom = z;
	root.style.zoom = ( z === 1 ? '' : String( z ) );
	root.classList.toggle( 'vuo-zoom-int', z > 1 && z === Math.round( z ) );
	root.style.setProperty( '--vuo-vh', ( ( window.innerHeight || 1080 ) / z / 100 ) + 'px' );
	root.classList.toggle( 'vuo-short', ( window.innerHeight || 1080 ) / z < 970 );
	root.style.setProperty( '--vuo-vw', ( ( window.innerWidth || 1920 ) / z / 100 ) + 'px' );
	vuoMeasureZoom();
}

function vuoRect( el )
{
	var r = el.getBoundingClientRect(), k = vuoRectK;
	if ( k === 1 ) return r;
	return { left: r.left / k, top: r.top / k, right: r.right / k, bottom: r.bottom / k, width: r.width / k, height: r.height / k };
}

function vuoVW()
{
	return ( window.innerWidth || 1920 ) / vuoZoom;
}

function vuoVH()
{
	return ( window.innerHeight || 1080 ) / vuoZoom;
}

function vuoCopyPath( sub, m )
{
	var ok = false, sep = /win/i.test( navigator.platform || '' ) ? '\\' : '/';
	try
	{
		var ta = document.createElement( 'textarea' );
		ta.value = [ 'steamapps', 'common', 'GarrysMod', 'garrysmod' ].concat( sub ).join( sep );
		ta.style.cssText = 'position:fixed;opacity:0';
		document.body.appendChild( ta );
		ta.select();
		ok = document.execCommand( 'copy' );
		document.body.removeChild( ta );
	}
	catch ( e )
	{
		vuoWarn( 'copying the path', e );
	}

	if ( m )
	{
		m.textContent = ok ? vuoT( 'copied' ) : [ 'steamapps', 'common', 'GarrysMod', '...' ].join( sep );
		clearTimeout( m._vuoT );
		m._vuoT = setTimeout( function() { m.textContent = ''; }, 3400 );
	}
}

var vuoCfg = {
	uiScale: 0, dim: 0.48, panelOp: 0.68, stFold: null, tipShut: [], tips: true, mpListShut: false, accentBlue: '17,148,240',
	accentGreen: '60,200,140', oneColor: false, pageLine: 'off', accentGreenPrev: '', music: true, autoplay: false, bg: '', bgOn: [], bgSwap: 30,
	bgFade: true, bgBlurOn: false, bgBlur: 0, bganim: 'none', liveBg: false, liveBgAuto: false, liveBgMap: 'random', shuffle: false, repeat: 'off',
	disabled: [], crossfade: 0, stopOnJoin: false, npToast: true, customSounds: true, hoverStyle: 'vuo', hoverBar: false, font: '', menuFontSize: 24,
	menuSpacing: 0.04, vol: 0.7,
	menuLayout: 'cinematic', menuAlign: 'center', menuShade: null, menuShadeStr: 0.5, cfgV: 2, loBtnX: 0, loBtnY: 0, loLogoX: 0, loLogoY: 0,
	loLogoScale: 1, loLogoHide: false, loLogoAlign: null, logoIdle: true, textIdle: true, navIdle: true, navIconsOnly: false,
	navPbX: 0, navPbY: 0, navGmX: 0, navGmY: 0, navGtX: 0, navGtY: 0, navLgX: 0, navLgY: 0,
	navNwX: 0, navNwY: 0, navStX: 0, navStY: 0, navMuX: 0, navMuY: 0,
	ldWidth: 280, ldBar: 7, ldStyle: 'round', ldText: 13, ldPos: 'right', ldY: 0, ldInfoScale: 1, ldInfoPos: 'left', ldInfoY: 100,
	ldInfoCorner: 'round', ldBox: 'dark', ldBoxOp: 80, updSeen: '', updOk: ''
};

var vuoSt = { built: false, open: false, panel: null, btn: null, bgs: [], defbgs: [], bgTab: '', navTarget: 'problems' };

vuoApplyScale();
window.addEventListener( 'resize', vuoApplyScale );

function vuoHasLua()
{
	return typeof lua !== 'undefined' && !!lua.Run;
}

function vuoRun( code, arg )
{
	if ( !vuoHasLua() ) return false;
	if ( arg === undefined ) lua.Run( code );
	else lua.Run( code, arg );
	return true;
}

var vuoWarned = {};
function vuoWarn( what, e )
{
	if ( vuoWarned[what] ) return;
	vuoWarned[what] = true;
	console.warn( 'Vanilla UI+: ' + what + ' failed: ' + ( ( e && e.message ) || e ) );
}

function vuoSaveCfg()
{
	vuoRun( "cookie.Set('vuo_settings', %s)", JSON.stringify( vuoCfg ) );
	vuoSyncPush();
}

var vuoSyncLast = null;
function vuoSyncPush()
{
	var cl = function( v ) { return String( v == null ? '' : v ).replace( /[^\w,.\-]/g, '' ); };
	var s = 'ab=' + cl( vuoCfg.accentBlue ) + ' ag=' + cl( vuoCfg.accentGreen ) + ' lay=' + cl( vuoCfg.menuLayout || 'centered' ) + ' al=' +
		cl( vuoCfg.menuAlign || vuoDefaultAlign() ) + ' bar=' + ( vuoCfg.hoverBar ? 1 : 0 ) + ' hov=' + cl( vuoCfg.hoverStyle || 'vuo' ) + ' snd=' +
		( vuoCfg.customSounds ? 1 : 0 );
	if ( s === vuoSyncLast ) return;
	if ( vuoRun( "if GetConVar('vuo_sync') then RunConsoleCommand('vuo_sync', %s) end", s ) ) vuoSyncLast = s;
}

function vuoOpenURL( u )
{
	vuoRun( 'gui.OpenURL(%s)', u );
}

var vuoDrag = null, vuoDragDone = null, vuoDragEl = null;
function vuoDragBind( el, onFrac, onCommit )
{
	if ( !el ) return;
	function set( e )
	{
		var r = vuoRect( el );
		var f = Math.max( 0, Math.min( 1, ( e.clientX / vuoEvtK - r.left ) / r.width ) );
		onFrac( f );
	}

	el.addEventListener( 'mousedown', function( e )
	{
		vuoDrag = set;
		vuoDragDone = onCommit || null;
		vuoDragEl = el;
		el.classList.add( 'vuo-sliding' );
		set( e );
		e.preventDefault();
	} );
}

function vuoSliderBind( id, onFrac )
{
	vuoDragBind( vuoEl( id ), function( f )
	{
		onFrac( f );
		vuoStSync();
	}, vuoSaveCfg );
}

document.addEventListener( 'mousemove', function( e )
{
	if ( vuoDrag ) vuoDrag( e );
} );

document.addEventListener( 'mouseup', function()
{
	if ( vuoDrag )
	{
		vuoDrag = null;
		var d = vuoDragDone;
		vuoDragDone = null;
		if ( vuoDragEl )
		{
			vuoDragEl.classList.remove( 'vuo-sliding' );
			vuoDragEl = null;
		}

		if ( d ) d();
	}
} );

function vuoApplyDim()
{
	var o = document.getElementById( 'gm_overlay' );
	if ( o ) o.style.setProperty( 'background', 'rgba(0,0,0,' + vuoCfg.dim + ')', 'important' );
}

function vuoPanelOp()
{
	var a = +vuoCfg.panelOp;
	return isFinite( a ) && a > 0 ? Math.max( 0.3, Math.min( 0.95, a ) ) : 0.68;
}

function vuoApplyPanelOp()
{
	var a = vuoPanelOp(), r = document.documentElement.style;
	r.setProperty( '--vuo-pop-a', String( a ) );
	r.setProperty( '--vuo-note-a', String( Math.round( a * 0.7 * 1000 ) / 1000 ) );
}

function vuoHslToRgb( h )
{
	var s = 0.72, l = 0.55;
	h = ( ( ( h % 360 ) + 360 ) % 360 ) / 360;
	function hp( p, q, t )
	{
		if ( t < 0 ) t += 1;
		if ( t > 1 ) t -= 1;
		if ( t < 1 / 6 ) return p + ( q - p ) * 6 * t;
		if ( t < 1 / 2 ) return q;
		if ( t < 2 / 3 ) return p + ( q - p ) * ( 2 / 3 - t ) * 6;
		return p;
	}

	var q = l < 0.5 ? l * ( 1 + s ) : l + s - l * s, p = 2 * l - q;
	return Math.round( hp( p, q, h + 1 / 3 ) * 255 ) + ',' + Math.round( hp( p, q, h ) * 255 ) + ',' + Math.round( hp( p, q, h - 1 / 3 ) * 255 );
}

function vuoRgbToHue( str )
{
	var a = ( str || '' ).split( ',' ), r = ( +a[0] || 0 ) / 255, g = ( +a[1] || 0 ) / 255, b = ( +a[2] || 0 ) / 255;
	var mx = Math.max( r, g, b ), mn = Math.min( r, g, b ), d = mx - mn, h = 0;
	if ( d === 0 ) h = 0;
	else if ( mx === r ) h = ( ( g - b ) / d ) % 6;
	else if ( mx === g ) h = ( b - r ) / d + 2;
	else h = ( r - g ) / d + 4;

	h *= 60;
	if ( h < 0 ) h += 360;
	return h;
}

function vuoApplyAccent()
{
	var d = document.documentElement;
	d.style.setProperty( '--vuo-blue-rgb', vuoCfg.accentBlue || '17,148,240' );
	d.style.setProperty( '--vuo-green-rgb', vuoCfg.accentGreen || '60,200,140' );
	var ex = document.getElementById( 'vuo_accent_css' );
	if ( ex && ex.parentNode ) ex.parentNode.removeChild( ex );
}

function vuoApplyMusic()
{
	var h = window.location.hash, onMain = ( h === '#/' || h === '#' || h === '' );
	if ( vuoMusic.btn ) vuoMusic.btn.style.display = ( vuoCfg.music && onMain ) ? 'flex' : 'none';
	if ( !vuoCfg.music && vuoMusic.audio )
	{
		try { vuoMusic.audio.pause(); } catch ( e ) {}
		if ( vuoMusic.open ) vuoMusicToggle();
	}
}
