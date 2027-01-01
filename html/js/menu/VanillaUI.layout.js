function vuoApplyLayout()
{
	var st = vuoEl( 'vuo_layout_css' );
	if ( !st )
	{
		st = document.createElement( 'style' );
		st.id = 'vuo_layout_css';
		document.head.appendChild( st );
	}

	var bx = vuoOff( 'loBtnX' ), by = vuoOff( 'loBtnY' ), lx = vuoOff( 'loLogoX' ), ly = vuoOff( 'loLogoY' ), ls = vuoCfg.loLogoScale || 1;
	var css =
		'div[ng-controller="ControllerMain"] .options ul{transform:translate(' + bx + 'px,' + by + 'px);}' +
		'div[ng-controller="ControllerMain"] .options ul li:first-child img{transform:translate(calc(' + ( lx - bx ) +
			'px + var(--vuo-idle-x, 0px)),calc(' + ( ly - by ) + 'px + var(--vuo-idle-y, 0px))) scale(' + ls + ');transform-origin:left center;}' +
		'#vuo_g10logo{transform:translate(calc(' + lx + 'px + var(--vuo-idle-x, 0px)),calc(' + ly + 'px + var(--vuo-idle-y, 0px))) scale(' + ls +
			');}';

	if ( vuoCfg.loLogoHide )
		css += 'div[ng-controller="ControllerMain"] .options ul li:first-child{display:none !important;}';
	document.body.classList.toggle( 'vuo-logo-off', !!vuoCfg.loLogoHide );
	var navList = [
		[ '#NavBar .button[ng-click="ToggleProblems()"]', 'navPbX', 'navPbY' ],
		[ '#NavBar .button[ng-click="ToggleGames()"]', 'navGmX', 'navGmY' ],
		[ '#NavBar .button[ng-click="ToggleGamemodes()"]', 'navGtX', 'navGtY' ],
		[ '#NavBar .button[ng-click="ToggleLanguage()"]', 'navLgX', 'navLgY' ],
		[ '#vuo_news_btn', 'navNwX', 'navNwY' ],
		[ '#vuo_settings_btn', 'navStX', 'navStY' ],
		[ '#vuo_music_btn', 'navMuX', 'navMuY' ]
	];

	for ( var ni = 0; ni < navList.length; ni++ )
	{
		var ix = vuoOff( navList[ni][1] ), iy = vuoOff( navList[ni][2] );
		if ( ix || iy ) css += navList[ni][0] + '{--vuo-nx:' + ix + 'px;--vuo-ny:' + iy + 'px;}';
	}

	st.textContent = css;
	var van = ( vuoCfg.menuLayout === 'vanilla' );
	document.body.classList.toggle( 'vuo-menu-shade', vuoShadeOn() );
	vuoApplyShade();
	document.body.classList.toggle( 'vuo-layout-centered', !vuoCfg.menuLayout || vuoCfg.menuLayout === 'centered' );
	document.body.classList.toggle( 'vuo-layout-vanilla', van );
	document.body.classList.toggle( 'vuo-layout-vanillaright', vuoCfg.menuLayout === 'vanillaright' );
	document.body.classList.toggle( 'vuo-layout-gmod10', vuoCfg.menuLayout === 'gmod10' );
	document.body.classList.toggle( 'vuo-layout-cinematic', vuoCfg.menuLayout === 'cinematic' );
	document.body.classList.toggle( 'vuo-layout-modern', vuoCfg.menuLayout === 'modern' );
	document.body.classList.toggle( 'vuo-nav-icons', !!vuoCfg.navIconsOnly );
	vuoMnTick();
	var mal = vuoCfg.menuAlign || 'center';
	document.body.classList.remove( 'vuo-malign-left', 'vuo-malign-center', 'vuo-malign-right' );
	document.body.classList.add( 'vuo-malign-' + mal );
	var lal = vuoCfg.loLogoAlign || vuoDefaultAlign();
	document.body.classList.remove( 'vuo-lalign-left', 'vuo-lalign-center', 'vuo-lalign-right' );
	document.body.classList.add( 'vuo-lalign-' + lal );
	vuoCinLogoFix();
	vuoLogoEdgeApply();
	if ( vuoNewsBtn )
	{
		vuoNewsBtn._vuoVanilla = van;
		vuoNewsBtn._vuoVanillaRight = ( vuoCfg.menuLayout === 'vanillaright' );
		if ( vuoCfg.menuLayout !== 'cinematic' )
		{
			vuoNewsBtn.style.left = van ? 'auto' : '5px';
			vuoNewsBtn.style.right = van ? '5px' : 'auto';
		}
	}
}

function vuoDefaultAlign( lo )
{
	lo = lo || vuoCfg.menuLayout;
	if ( lo === 'vanilla' ) return 'left';
	if ( lo === 'vanillaright' ) return 'right';
	if ( lo === 'gmod10' || lo === 'modern' ) return 'left';
	return 'center';
}

var VUO_SHADE_PROFILE = [ [ 0, 0.94 ], [ 0.0625, 0.94 ], [ 0.125, 0.92 ], [ 0.25, 0.82 ], [ 0.375, 0.66 ], [ 0.5, 0.47 ], [ 0.625, 0.28 ],
	[ 0.75, 0.12 ], [ 0.875, 0.02 ], [ 1, 0 ] ];
function vuoShadeOn()
{
	var m = vuoCfg.menuShade;
	return ( m === true || m === false ) ? m : ( vuoCfg.menuLayout || 'centered' ) !== 'centered';
}

function vuoShadeStr()
{
	var s = +vuoCfg.menuShadeStr;
	return isFinite( s ) && s >= 0 ? s : 0.5;
}

function vuoApplyShade()
{
	var s = Math.min( 1.5, vuoShadeStr() ), lo = vuoCfg.menuLayout || 'centered', pos, head;
	if ( lo === 'vanilla' || lo === 'gmod10' || lo === 'vanillaright' )
	{
		head = 'linear-gradient(' + ( lo === 'vanillaright' ? '270deg' : '90deg' );
		pos = function( t ) { return Math.round( t * 1024 ) + 'px'; };
	}
	else if ( lo === 'cinematic' || lo === 'modern' )
	{
		var ext = ( lo === 'cinematic' ? 32 : 55 );
		head = 'linear-gradient(0deg';
		pos = function( t ) { return 'calc(var(--vuo-vh, 1vh) * ' + ( Math.round( t * ext * 100 ) / 100 ) + ')'; };
	}
	else
	{
		head = 'radial-gradient(ellipse calc(var(--vuo-vw, 1vw) * 30) calc(var(--vuo-vh, 1vh) * 50) at 50% 50%';
		pos = function( t ) { return Math.round( t * 1000 ) / 10 + '%'; };
	}

	var g = head;
	for ( var i = 0; i < VUO_SHADE_PROFILE.length; i++ )
	{
		var p = VUO_SHADE_PROFILE[i];
		g += ', rgba(0,0,0,' + ( Math.round( Math.min( 1, p[1] * s ) * 1000 ) / 1000 ) + ') ' + pos( p[0] );
	}

	document.documentElement.style.setProperty( '--vuo-shade-bg', g + ')' );
}

function vuoApplyHover()
{
	var van = ( vuoCfg.hoverStyle === 'vanilla' );
	document.body.classList.toggle( 'vuo-hover-vanilla', van );
	document.body.classList.toggle( 'vuo-hover-nobar', van || !vuoCfg.hoverBar || vuoCfg.menuLayout === 'modern' );
}

function vuoApplyLines()
{
	document.body.classList.toggle( 'vuo-line-gray', vuoCfg.pageLine === 'gray' );
	document.body.classList.toggle( 'vuo-line-accent', vuoCfg.pageLine === 'accent' );
}

function vuoApplyAll()
{
	vuoApplyScale();
	vuoApplyDim();
	vuoApplyPanelOp();
	vuoApplyAccent();
	vuoApplyMusic();
	vuoApplyBg();
	vuoApplyFont();
	vuoApplyLayout();
	vuoApplyHover();
	vuoApplyLines();
}

function vuoNavKeys()
{
	var t = vuoSt.navTarget || 'problems';
	if ( t === 'games' ) return [ 'navGmX', 'navGmY' ];
	if ( t === 'gamemode' ) return [ 'navGtX', 'navGtY' ];
	if ( t === 'lang' ) return [ 'navLgX', 'navLgY' ];
	if ( t === 'news' ) return [ 'navNwX', 'navNwY' ];
	if ( t === 'settings' ) return [ 'navStX', 'navStY' ];
	if ( t === 'music' ) return [ 'navMuX', 'navMuY' ];
	return [ 'navPbX', 'navPbY' ];
}

function vuoNavRange( axis )
{
	return Math.max( 200, axis === 'y' ? vuoVH() : vuoVW() );
}

function vuoNavSels( t )
{
	if ( t === 'games' ) return [ '#NavBar .button[ng-click="ToggleGames()"]' ];
	if ( t === 'gamemode' ) return [ '#NavBar .button[ng-click="ToggleGamemodes()"]' ];
	if ( t === 'lang' ) return [ '#NavBar .button[ng-click="ToggleLanguage()"]' ];
	if ( t === 'news' ) return [ '#vuo_news_btn' ];
	if ( t === 'settings' ) return [ '#vuo_settings_btn' ];
	if ( t === 'music' ) return [ '#vuo_music_btn' ];
	return [ '#NavBar .button[ng-click="ToggleProblems()"]' ];
}

var VUO_BTN_SEL = 'div[ng-controller="ControllerMain"] .options ul';
var VUO_LOGO_SEL = 'div[ng-controller="ControllerMain"] .options ul li:first-child img';
var VUO_LOGO_SVG = 'img/vuo_logo.svg', VUO_LOGO_G10 = 'img/vuo_logo_gmod10.svg', vuoLogoFont = null;
function vuoLogoFontOk()
{
	if ( vuoLogoFont !== null ) return vuoLogoFont;
	try
	{
		var x = document.createElement( 'canvas' ).getContext( '2d' ), t = 'garry’s mod';
		x.font = 'bold 72px monospace';
		var m = x.measureText( t ).width;
		x.font = 'bold 72px Arial, "Liberation Sans", monospace';
		vuoLogoFont = ( x.measureText( t ).width !== m );
	}
	catch ( e )
	{
		vuoLogoFont = false;
	}

	return vuoLogoFont;
}

function vuoLogoVanilla( img )
{
	try
	{
		if ( img.naturalWidth !== 288 || img.naturalHeight !== 128 ) return false;
		var c = document.createElement( 'canvas' );
		c.width = 288;
		c.height = 128;
		var x = c.getContext( '2d' );
		x.drawImage( img, 0, 0 );
		var d = x.getImageData( 0, 0, 288, 128 ).data;
		var near = function( i, j, r, g, b, a )
		{
			var k = ( j * 288 + i ) * 4;
			return Math.abs( d[k] - r ) < 4 && Math.abs( d[ k + 1 ] - g ) < 4 && Math.abs( d[ k + 2 ] - b ) < 4 && Math.abs( d[ k + 3 ] - a ) < 4;
		};

		return near( 60, 50, 17, 148, 240, 255 ) && near( 0, 64, 155, 155, 155, 102 ) && near( 200, 64, 255, 255, 255, 255 ) &&
			near( 5, 5, 0, 0, 0, 0 );
	}
	catch ( e )
	{
		return false;
	}
}

function vuoCinLogoFix()
{
	var opts = document.querySelector( 'div[ng-controller="ControllerMain"] .options' ), ul = opts ? opts.querySelector( 'ul' ) : null,
		lg = ul ? ul.querySelector( 'li:first-child' ) : null;
	if ( !lg ) return;
	if ( vuoCfg.menuLayout !== 'cinematic' )
	{
		if ( lg._vuoCinLogo )
		{
			lg._vuoCinLogo = false;
			lg.style.removeProperty( 'left' );
			lg.style.removeProperty( 'right' );
			lg.style.removeProperty( 'width' );
		}

		return;
	}

	var gl = Math.round( ( 60 - ul.offsetLeft - vuoOff( 'loBtnX' ) ) * 10 ) / 10 + 'px', gw = Math.max( 0, opts.clientWidth - 120 ) + 'px';
	lg._vuoCinLogo = true;
	if ( lg.style.getPropertyValue( 'left' ) !== gl ) lg.style.setProperty( 'left', gl, 'important' );
	if ( lg.style.getPropertyValue( 'width' ) !== gw ) lg.style.setProperty( 'width', gw, 'important' );
	if ( lg.style.getPropertyValue( 'right' ) !== 'auto' ) lg.style.setProperty( 'right', 'auto', 'important' );
}

function vuoLogoEdge()
{
	var lal = vuoCfg.loLogoAlign || vuoDefaultAlign();
	if ( lal === 'center' ) return 'center';
	var lg = document.querySelector( 'div[ng-controller="ControllerMain"] .options ul li:first-child' ), img = lg ? lg.querySelector( 'img' ) : null,
		wide = false;
	if ( img && img.offsetWidth && vuoCfg.menuLayout !== 'cinematic' )
	{
		var cs = getComputedStyle( lg ), cw = lg.clientWidth - ( parseFloat( cs.paddingLeft ) || 0 ) - ( parseFloat( cs.paddingRight ) || 0 );
		wide = img.offsetWidth * ( vuoCfg.loLogoScale || 1 ) > cw + 0.5;
	}

	return ( ( lal === 'left' ) !== wide ) ? 'start' : 'end';
}

function vuoLogoEdgeApply()
{
	var e = vuoLogoEdge(), b = document.body;
	if ( b._vuoLedge === e ) return;
	b._vuoLedge = e;
	b.classList.remove( 'vuo-ledge-start', 'vuo-ledge-center', 'vuo-ledge-end' );
	b.classList.add( 'vuo-ledge-' + e );
}

function vuoLogoTick()
{
	var img = document.querySelector( VUO_LOGO_SEL );
	if ( !img ) return;
	var src = img.getAttribute( 'src' ) || '';
	if ( src !== VUO_LOGO_SVG && img._vuoPng !== src )
	{
		if ( !img.complete || !img.naturalWidth ) return;
		img._vuoPng = src;
		img._vuoVanilla = vuoLogoVanilla( img );
	}

	var want = img._vuoVanilla && vuoZoom * ( vuoCfg.loLogoScale || 1 ) > 1 && vuoLogoFontOk();
	vuoLogoEdgeApply();
	if ( want && src !== VUO_LOGO_SVG ) img.setAttribute( 'src', VUO_LOGO_SVG );
	else if ( !want && src === VUO_LOGO_SVG ) img.setAttribute( 'src', img._vuoPng );
}

var VUO_NAV_GAP = 10;
var vuoCinEls = [];
function vuoCinPin( el, x )
{
	if ( !el._vuoCin )
	{
		el._vuoCin = true;
		vuoCinEls.push( el );
	}

	var s = el.style;
	s.position = 'fixed';
	s.top = '5px';
	s.margin = '0';
	s.zIndex = '1001';
	s.left = x + 'px';
	s.right = 'auto';
}

function vuoCinTick( onMain )
{
	var on = ( vuoCfg.menuLayout === 'cinematic' && onMain ), nav = document.getElementById( 'NavBar' );
	if ( nav && nav.classList.contains( 'vuo-cin-nav' ) !== on ) nav.classList.toggle( 'vuo-cin-nav', on );
	if ( !on )
	{
		for ( var c = 0; c < vuoCinEls.length; c++ )
		{
			var cs = vuoCinEls[c].style;
			cs.position = '';
			cs.top = '';
			cs.margin = '';
			cs.zIndex = '';
			cs.left = '';
			cs.right = '';
			vuoCinEls[c]._vuoCin = false;
		}

		vuoCinEls = [];
		var lg0 = document.querySelector( 'div[ng-controller="ControllerMain"] .options ul > li:first-child' );
		if ( lg0 && lg0._vuoCinLogo )
		{
			lg0._vuoCinLogo = false;
			lg0.style.removeProperty( 'left' );
			lg0.style.removeProperty( 'right' );
			lg0.style.removeProperty( 'width' );
		}

		return null;
	}

	var lis = document.querySelectorAll( 'div[ng-controller="ControllerMain"] .options ul > li' ), seen = false;
	for ( var i = 1; i < lis.length; i++ )
	{
		var sp = !lis[i].querySelector( 'a' ), vis = !sp && !lis[i].classList.contains( 'ng-hide' );
		lis[i].classList.toggle( 'vuo-cin-sp', sp );
		lis[i].classList.toggle( 'vuo-cin-sep', vis && seen );
		if ( vis ) seen = true;
	}

	var opts = document.querySelector( 'div[ng-controller="ControllerMain"] .options' ), ul = opts ? opts.querySelector( 'ul' ) : null;
	if ( ul && ul.offsetWidth )
	{
		var k = Math.round( Math.max( 0.5, Math.min( 1, ( vuoVW() - 120 ) / ul.offsetWidth ) ) * 1000 ) / 1000;
		if ( opts._vuoFit !== k )
		{
			opts._vuoFit = k;
			opts.style.setProperty( '--vuo-cin-fit', String( k ) );
		}

		vuoCinLogoFix();
	}

	var q = function( c ) { return document.querySelector( '#NavBar .button[ng-click' + c + ']' ); };
	var lang = q( '="ToggleLanguage()"' ), right = Array.prototype.slice.call( document.querySelectorAll( '#NavBar .group.center .button' ) );
	if ( lang ) lang.style.display = 'inline-block';
	right.push( q( '^="TogglePopup"' ), q( '="ToggleProblems()"' ), q( '="ToggleGamemodes()"' ), q( '="ToggleGames()"' ) );
	var left = [ vuoNewsBtn, lang, vuoSt.btn, vuoMusic.btn ];
	var out = { lang: null, st: null, mu: null }, x = 5, el, w, j;
	for ( j = 0; j < left.length; j++ )
	{
		el = left[j];
		w = el ? el.offsetWidth : 0;
		if ( !w ) continue;
		if ( el === lang ) out.lang = x;
		else if ( el === vuoSt.btn ) out.st = x;
		else if ( el === vuoMusic.btn ) out.mu = x;
		else
		{
			el.style.left = x + 'px';
			el.style.right = 'auto';
		}

		x += w + VUO_NAV_GAP;
	}

	x = vuoVW() - 5;
	for ( j = right.length - 1; j >= 0; j-- )
	{
		el = right[j];
		w = el ? el.offsetWidth : 0;
		if ( !w ) continue;
		x -= w;
		vuoCinPin( el, x );
		x -= VUO_NAV_GAP;
	}

	return out;
}

function vuoMnTick()
{
	if ( vuoCfg.menuLayout !== 'modern' ) return;
	var lis = document.querySelectorAll( 'div[ng-controller="ControllerMain"] .options ul > li' ), role = [], i, k, a, c, h;
	for ( i = 1; i < lis.length; i++ )
	{
		a = lis[i].querySelector( 'a' );
		role[i] = null;
		if ( !a ) continue;
		c = a.getAttribute( 'ng-click' ) || '';
		h = a.getAttribute( 'ng-href' ) || '';
		role[i] = ( c.indexOf( 'BackToGame' ) >= 0 || h === '#/newgame/' ||
			h === '#/servers/' ) ? 'cta' : ( c.indexOf( 'MenuOption' ) >= 0 ? 'sys' : 'link' );
	}

	var pri = false, prev = null, vis, br, nx;
	for ( i = 1; i < lis.length; i++ )
	{
		vis = !lis[i].classList.contains( 'ng-hide' );
		br = false;
		nx = null;
		if ( !role[i] && vis && prev )
		{
			for ( k = i + 1; k < lis.length && !nx; k++ )
				if ( role[k] && !lis[k].classList.contains( 'ng-hide' ) ) nx = role[k];
			br = !!nx && nx !== prev;
		}

		lis[i].classList.toggle( 'vuo-mn-cta', role[i] === 'cta' );
		lis[i].classList.toggle( 'vuo-mn-link', role[i] === 'link' );
		lis[i].classList.toggle( 'vuo-mn-sys', role[i] === 'sys' );
		lis[i].classList.toggle( 'vuo-mn-pri', role[i] === 'cta' && vis && !pri );
		lis[i].classList.toggle( 'vuo-mn-br', br );
		lis[i].classList.toggle( 'vuo-mn-rule', br && nx === 'sys' );
		if ( role[i] === 'cta' && vis ) pri = true;
		if ( br ) prev = null;
		else if ( role[i] && vis ) prev = role[i];
	}
}

function vuoLogoSel()
{
	return vuoCfg.menuLayout === 'gmod10' ? '#vuo_g10logo' : VUO_LOGO_SEL;
}

function vuoG10Tick( onMain )
{
	var el = vuoEl( 'vuo_g10logo' );
	var img = ( vuoCfg.menuLayout === 'gmod10' ) ? document.querySelector( VUO_LOGO_SEL ) : null;
	if ( !img || !img._vuoPng )
	{
		if ( el ) el.style.display = 'none';
		return;
	}

	if ( !el )
	{
		el = document.createElement( 'img' );
		el.id = 'vuo_g10logo';
		el.alt = '';
		document.body.appendChild( el );
	}

	var stacked = !!( img._vuoVanilla && vuoLogoFontOk() ), src = stacked ? VUO_LOGO_G10 : img._vuoPng;
	if ( el.getAttribute( 'src' ) !== src ) el.setAttribute( 'src', src );
	el.classList.toggle( 'vuo-g10-stacked', stacked );
	var show = onMain && !vuoCfg.loLogoHide;
	if ( ( el.style.display !== 'none' ) !== show ) el.style.display = show ? '' : 'none';
}

var vuoIdle = {
	last: Date.now(), on: false, logo: false, text: false, nav: false, ls: false, ts: false, ns: false, amp: 0, t: 0, prev: 0, raf: 0, nextIco: 0,
	lastIco: null, navList: null, navT: 0
};

var vuoIdleEv = [ 'mousemove', 'mousedown', 'wheel', 'keydown' ];
for ( var vie = 0; vie < vuoIdleEv.length; vie++ )
	document.addEventListener( vuoIdleEv[vie], function() { vuoIdle.last = Date.now(); }, true );
var VUO_IDLE_ICONS = [ '#vuo_news_btn', '#NavBar .button[ng-click="ToggleLanguage()"]', '#vuo_settings_btn', '#vuo_music_btn',
	'#NavBar .button[ng-click="ToggleGames()"]', '#NavBar .button[ng-click="ToggleGamemodes()"]' ];
function vuoIdleLogo( x, y )
{
	var els = [ document.querySelector( VUO_LOGO_SEL ), vuoEl( 'vuo_g10logo' ) ];
	for ( var i = 0; i < els.length; i++ )
	{
		var s = els[i] && els[i].style;
		if ( !s ) continue;
		if ( x === null )
		{
			if ( s.willChange )
			{
				s.removeProperty( '--vuo-idle-x' );
				s.removeProperty( '--vuo-idle-y' );
				s.willChange = '';
			}
		}
		else
		{
			s.setProperty( '--vuo-idle-x', x.toFixed( 2 ) + 'px' );
			s.setProperty( '--vuo-idle-y', y.toFixed( 2 ) + 'px' );
			s.willChange = 'transform';
		}
	}
}

function vuoIdleText( t, k )
{
	var lis = document.querySelectorAll( 'div[ng-controller="ControllerMain"] .options ul > li' ), w = Math.PI * 2, n = 0;
	for ( var i = 1; i < lis.length; i++ )
	{
		var s = lis[i].style;
		if ( k === null || !lis[i].querySelector( 'a' ) || lis[i].classList.contains( 'ng-hide' ) )
		{
			if ( s.transform )
			{
				s.transform = '';
				s.willChange = '';
			}

			continue;
		}

		s.transform = 'translateY(' + ( -Math.sin( w * t / 4.8 - n * 0.55 ) * 3 * k ).toFixed( 2 ) + 'px)';
		s.willChange = 'transform';
		n++;
	}
}

function vuoIdleIcon()
{
	var pool = [], el, i;
	for ( i = 0; i < VUO_IDLE_ICONS.length; i++ )
	{
		el = document.querySelector( VUO_IDLE_ICONS[i] );
		if ( el && el.offsetWidth && el !== vuoIdle.lastIco && !el.classList.contains( 'vuo-playing' ) )
			pool.push( el );
	}

	if ( !pool.length ) return;
	el = pool[ Math.floor( Math.random() * pool.length ) ];
	vuoIdle.lastIco = el;
	el.classList.add( 'vuo-ico-play' );
	setTimeout( function() { el.classList.remove( 'vuo-ico-play' ); }, 1000 );
}

var VUO_IDLE_NAV = '#vuo_news_btn, #vuo_settings_btn, #vuo_music_btn, #NavBar .button';
function vuoIdleNavOff( el )
{
	var s = el.style;
	if ( s.willChange )
	{
		s.removeProperty( '--vuo-idle-n' );
		s.willChange = '';
	}
}

function vuoIdleNavClear()
{
	var els = document.querySelectorAll( VUO_IDLE_NAV );
	for ( var i = 0; i < els.length; i++ ) vuoIdleNavOff( els[i] );
	vuoIdle.navList = null;
}

function vuoIdleNav( t, k )
{
	var i, el, w = Math.PI * 2;
	if ( !vuoIdle.navList || t - vuoIdle.navT > 1 )
	{
		vuoIdleNavClear();
		var els = document.querySelectorAll( VUO_IDLE_NAV ), list = [];
		for ( i = 0; i < els.length; i++ )
		{
			if ( els[i].offsetWidth )
			{
				els[i]._vuoX = els[i].getBoundingClientRect().left;
				list.push( els[i] );
			}
		}

		list.sort( function( a, b ) { return a._vuoX - b._vuoX; } );
		vuoIdle.navList = list;
		vuoIdle.navT = t;
	}

	var card = vuoUpd.el && vuoUpd.el.classList.contains( 'vuo-open' );
	for ( i = 0; i < vuoIdle.navList.length; i++ )
	{
		el = vuoIdle.navList[i];
		if ( el.classList.contains( 'vuo-btn-active' ) || ( card && el === vuoSt.btn ) )
		{
			vuoIdleNavOff( el );
			continue;
		}

		el.style.setProperty( '--vuo-idle-n', ( -Math.sin( w * t / 4.8 - i * 0.55 ) * 2 * k ).toFixed( 2 ) + 'px' );
		el.style.willChange = 'transform';
	}
}

function vuoIdleRest()
{
	if ( vuoIdle.raf ) cancelAnimationFrame( vuoIdle.raf );
	vuoIdle.raf = 0;
	vuoIdle.amp = 0;
	vuoIdle.prev = 0;
	vuoIdleLogo( null );
	vuoIdleText( 0, null );
	vuoIdleNavClear();
	vuoIdle.ls = false;
	vuoIdle.ts = false;
	vuoIdle.ns = false;
}

function vuoIdleFrame( now )
{
	var dt = vuoIdle.prev ? Math.min( 0.1, ( now - vuoIdle.prev ) / 1000 ) : 0;
	vuoIdle.prev = now;
	vuoIdle.t += dt;
	vuoIdle.amp += ( ( vuoIdle.on ? 1 : 0 ) - vuoIdle.amp ) * Math.min( 1, dt * ( vuoIdle.on ? 0.6 : 4 ) );
	if ( !vuoIdle.on && vuoIdle.amp < 0.01 )
	{
		vuoIdleRest();
		return;
	}

	var w = Math.PI * 2, k = vuoIdle.amp, t = vuoIdle.t;
	if ( vuoIdle.logo )
	{
		vuoIdleLogo( Math.sin( w * t / 9 ) * 3 * k, -Math.sin( w * t / 5.5 ) * 7 * k );
		vuoIdle.ls = true;
	}
	else if ( vuoIdle.ls )
	{
		vuoIdleLogo( null );
		vuoIdle.ls = false;
	}

	if ( vuoIdle.text )
	{
		vuoIdleText( t, k );
		vuoIdle.ts = true;
	}
	else if ( vuoIdle.ts )
	{
		vuoIdleText( 0, null );
		vuoIdle.ts = false;
	}

	if ( vuoIdle.nav )
	{
		vuoIdleNav( t, k );
		vuoIdle.ns = true;
	}
	else if ( vuoIdle.ns )
	{
		vuoIdleNavClear();
		vuoIdle.ns = false;
	}

	if ( vuoIdle.nav && vuoIdle.on && k > 0.6 && t >= vuoIdle.nextIco )
	{
		vuoIdleIcon();
		vuoIdle.nextIco = t + 2.4 + Math.random() * 1.6;
	}

	vuoIdle.raf = requestAnimationFrame( vuoIdleFrame );
}

function vuoIdleTick( onMain )
{
	vuoIdle.logo = !!( vuoCfg.logoIdle && !vuoCfg.loLogoHide );
	vuoIdle.text = !!vuoCfg.textIdle;
	vuoIdle.nav = !!vuoCfg.navIdle;
	vuoIdle.on = !!( onMain && ( vuoIdle.logo || vuoIdle.text || vuoIdle.nav ) && !window.vuoLastInGame && !document.hidden &&
		Date.now() - vuoIdle.last > 20000 );
	if ( vuoIdle.on && !vuoIdle.raf )
	{
		vuoIdle.prev = 0;
		vuoIdle.nextIco = vuoIdle.t;
		vuoIdle.raf = requestAnimationFrame( vuoIdleFrame );
	}
}

var vuoFit = {};
function vuoOff( k )
{
	return ( vuoCfg[k] || 0 ) + ( vuoFit[k] || 0 );
}

function vuoAnimDone( el )
{
	var t = [ el, el.closest ? el.closest( 'li' ) : null ];
	for ( var k = 0; k < t.length; k++ )
	{
		if ( !t[k] || !t[k].getAnimations ) continue;
		var a = t[k].getAnimations();
		for ( var i = 0; i < a.length; i++ )
		{
			var n = String( a[i].animationName || '' );
			if ( n.indexOf( 'vuoNavIn' ) === 0 || n.indexOf( 'vuoMenu' ) === 0 )
			{
				try { a[i].finish(); } catch ( e ) {}
			}
		}
	}
}

function vuoReplayIn()
{
	var els = document.querySelectorAll( 'div[ng-controller="ControllerMain"] .options ul li, #NavBar .button, #vuo_news_btn, #vuo_music_btn, #vuo_g10logo' ), i;
	for ( i = 0; i < els.length; i++ ) els[i].style.animation = 'none';
	void document.body.offsetWidth;
	for ( i = 0; i < els.length; i++ ) els[i].style.animation = '';
}

function vuoClampKeys( kx, ky, sels, keep )
{
	if ( vuoIdle.raf || vuoIdle.amp ) vuoIdleRest();
	if ( keep && ( vuoFit[kx] || vuoFit[ky] ) )
	{
		vuoFit[kx] = 0;
		vuoFit[ky] = 0;
		vuoApplyLayout();
	}

	var W = vuoVW(), H = vuoVH(), dx = 0, dy = 0, found = false;
	for ( var i = 0; i < sels.length; i++ )
	{
		var el = document.querySelector( sels[i] );
		if ( !el ) continue;
		vuoAnimDone( el );
		var r = vuoRect( el );
		if ( r.width === 0 && r.height === 0 ) continue;
		found = true;
		var cdx = r.left < 0 ? -r.left : ( r.right > W ? W - r.right : 0 );
		var cdy = r.top < 0 ? -r.top : ( r.bottom > H ? H - r.bottom : 0 );
		if ( Math.abs( cdx ) > Math.abs( dx ) ) dx = cdx;
		if ( Math.abs( cdy ) > Math.abs( dy ) ) dy = cdy;
	}

	if ( found && ( dx || dy ) )
	{
		var t = keep ? vuoCfg : vuoFit;
		t[kx] = Math.round( ( t[kx] || 0 ) + dx );
		t[ky] = Math.round( ( t[ky] || 0 ) + dy );
		vuoApplyLayout();
	}
}

function vuoClampAll()
{
	vuoFit = {};
	vuoApplyLayout();
	var hs = window.location.hash;
	vuoCinTick( hs === '#/' || hs === '#' || hs === '' );
	vuoClampKeys( 'loBtnX', 'loBtnY', [ VUO_BTN_SEL ] );
	if ( !vuoCfg.loLogoHide ) vuoClampKeys( 'loLogoX', 'loLogoY', [ vuoLogoSel() ] );
	var items = [ [ 'navPbX', 'navPbY', 'problems' ], [ 'navGmX', 'navGmY', 'games' ], [ 'navGtX', 'navGtY', 'gamemode' ],
		[ 'navLgX', 'navLgY', 'lang' ], [ 'navNwX', 'navNwY', 'news' ], [ 'navStX', 'navStY', 'settings' ], [ 'navMuX', 'navMuY', 'music' ] ];
	for ( var i = 0; i < items.length; i++ ) vuoClampKeys( items[i][0], items[i][1], vuoNavSels( items[i][2] ) );
}

var vuoResizeT = null;
window.addEventListener( 'resize', function()
{
	if ( !vuoSt.built ) return;
	if ( vuoResizeT ) clearTimeout( vuoResizeT );
	vuoResizeT = setTimeout( function()
	{
		vuoClampAll();
		vuoStSync();
		vuoSaveCfg();
	}, 250 );
} );
