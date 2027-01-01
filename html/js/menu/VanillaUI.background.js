var vuoBgCycle = { timer: null, idx: 0, layer: 0 };

function vuoBgEnsure()
{
	if ( !document.getElementById( 'vuo_bg' ) )
	{
		var mk = function( id, cls )
		{
			var e = document.getElementById( id );
			if ( !e )
			{
				e = document.createElement( 'div' );
				e.id = id;
				e.className = cls;
				document.body.insertBefore( e, document.body.firstChild );
			}

			return e;
		};

		mk( 'vuo_bg_overlay', 'vuo-bg-overlay' );
		mk( 'vuo_bg2', 'vuo-bg-layer' );
		mk( 'vuo_bg', 'vuo-bg-layer' );
	}

	return [ document.getElementById( 'vuo_bg' ), document.getElementById( 'vuo_bg2' ), document.getElementById( 'vuo_bg_overlay' ) ];
}

function vuoBgOn()
{
	return ( vuoCfg.bgOn && vuoCfg.bgOn.length ) ? vuoCfg.bgOn.slice() : [];
}

function vuoBgInner( layer )
{
	var inner = layer.firstElementChild;
	if ( !inner )
	{
		inner = document.createElement( 'div' );
		inner.className = 'vuo-bg-inner';
		layer.appendChild( inner );
	}

	return inner;
}

function vuoIsVideo( u )
{
	return /\.webm$/i.test( String( u || '' ).split( '?' )[0] );
}

function vuoCssBg()
{
	var on = vuoBgOn();
	return !!( on.length && ( ( vuoCfg.bgBlurOn && ( vuoCfg.bgBlur || 0 ) > 0 ) || on.some( vuoIsVideo ) ) );
}

function vuoBgVideoFree( v )
{
	v._tok = ( v._tok || 0 ) + 1;
	try { v.pause(); } catch ( e ) {}
	if ( v._blob )
	{
		try { URL.revokeObjectURL( v._blob ); } catch ( e ) {}
		v._blob = null;
	}

	v.removeAttribute( 'src' );
	try { v.load(); } catch ( e ) {}
}

function vuoBgVideoLoad( v, u )
{
	vuoBgVideoFree( v );
	var tok = v._tok;
	var go = function( src )
	{
		if ( v._tok !== tok ) return;
		v.src = src;
		vuoBgVideoTick();
	};

	try
	{
		var xhr = new XMLHttpRequest();
		xhr.open( 'GET', u, true );
		xhr.responseType = 'blob';
		xhr.onload = function()
		{
			if ( v._tok !== tok ) return;
			if ( ( xhr.status === 200 || xhr.status === 0 ) && xhr.response && xhr.response.size > 0 )
			{
				try
				{
					v._blob = URL.createObjectURL( xhr.response );
					go( v._blob );
					return;
				}
				catch ( e ) {}
			}

			go( u );
		};

		xhr.onerror = function() { go( u ); };
		xhr.send();
	}
	catch ( e )
	{
		go( u );
	}
}

var vuoBlurPx = 0, vuoBlurRaf = 0;
function vuoBgBlurDraw( cv )
{
	var img = cv._img;
	if ( !img || !img.width ) return;
	var vw = window.innerWidth || 1920, vh = window.innerHeight || 1080, S = vuoBlurPx * vuoZoom;
	var q = Math.min( S >= 10 ? 0.5 : 1, 2560 / ( vw * 1.16 ) );
	var W = Math.max( 2, Math.round( vw * 1.16 * q ) ), H = Math.max( 2, Math.round( vh * 1.16 * q ) ), r = S * q;
	var key = W + 'x' + H + '@' + r.toFixed( 2 );
	if ( cv._key === key ) return;
	cv._key = key;
	if ( cv.width !== W || cv.height !== H )
	{
		cv.width = W;
		cv.height = H;
	}

	var x = cv.getContext( '2d' );
	if ( !x ) return;
	var m = Math.ceil( r * 2 ), s = Math.max( ( W + 2 * m ) / img.width, ( H + 2 * m ) / img.height ), dw = img.width * s, dh = img.height * s;
	x.clearRect( 0, 0, W, H );
	x.filter = r > 0 ? ( 'blur(' + r.toFixed( 2 ) + 'px)' ) : 'none';
	x.drawImage( img, ( W - dw ) / 2, ( H - dh ) / 2, dw, dh );
	x.filter = 'none';
}

function vuoBgBlurAll()
{
	if ( vuoBlurRaf ) return;
	vuoBlurRaf = requestAnimationFrame( function()
	{
		vuoBlurRaf = 0;
		var c = document.querySelectorAll( '.vuo-bg-layer canvas.vuo-bg-cv' );
		for ( var i = 0; i < c.length; i++ ) vuoBgBlurDraw( c[i] );
	} );
}

function vuoBgCanvas( inner, u )
{
	var cv = inner.querySelector( 'canvas.vuo-bg-cv' );
	if ( !u )
	{
		if ( cv )
		{
			cv._tok = ( cv._tok || 0 ) + 1;
			cv._img = null;
			inner.removeChild( cv );
		}

		return;
	}

	if ( !cv )
	{
		cv = document.createElement( 'canvas' );
		cv.className = 'vuo-bg-cv';
		inner.appendChild( cv );
	}

	if ( cv._u === u ) return;
	cv._u = u;
	cv._key = null;
	cv._img = null;
	var x = cv.getContext( '2d' );
	if ( x ) x.clearRect( 0, 0, cv.width, cv.height );
	var tok = cv._tok = ( cv._tok || 0 ) + 1, img = new Image();
	img.onload = function()
	{
		if ( cv._tok !== tok ) return;
		cv._img = img;
		vuoBgBlurDraw( cv );
	};

	img.src = u;
}

function vuoBgSet( layer, u )
{
	var inner = vuoBgInner( layer ), vid = vuoIsVideo( u ), v = inner.querySelector( 'video.vuo-bg-vid' );
	layer.classList.toggle( 'vuo-bg-video', vid );
	inner.style.backgroundImage = '';
	if ( vid )
	{
		vuoBgCanvas( inner, '' );
		if ( !v )
		{
			v = document.createElement( 'video' );
			v.className = 'vuo-bg-vid';
			v.muted = true;
			v.loop = true;
			v.setAttribute( 'muted', '' );
			v.setAttribute( 'playsinline', '' );
			v.setAttribute( 'preload', 'auto' );
			inner.appendChild( v );
		}

		if ( v._u !== u )
		{
			v._u = u;
			vuoBgVideoLoad( v, u );
		}
	}
	else
	{
		if ( v )
		{
			vuoBgVideoFree( v );
			inner.removeChild( v );
		}

		vuoBgCanvas( inner, u );
	}
}

function vuoBgVideoTick()
{
	var ids = [ 'vuo_bg', 'vuo_bg2' ];
	for ( var i = 0; i < 2; i++ )
	{
		var el = document.getElementById( ids[i] );
		if ( !el ) continue;
		var v = el.querySelector( 'video.vuo-bg-vid' );
		if ( !v ) continue;
		var want = !window.vuoUiHidden && el.style.display !== 'none' && el.style.opacity !== '0' &&
			!document.body.classList.contains( 'vuo-live-on' ) && !!v.getAttribute( 'src' );
		if ( want && v.paused )
		{
			try
			{
				var p = v.play();
				if ( p && p.catch ) p.catch ( function() {} );
			}
			catch ( e ) {}
		}
		else if ( !want && !v.paused )
		{
			try { v.pause(); } catch ( e ) {}
		}
	}
}

function vuoAnimEff()
{
	return vuoCfg.bganim || 'none';
}

function vuoApplyBg()
{
	var on = vuoBgOn(), css = vuoCssBg();
	var ea = vuoAnimEff();
	var opts = { swap: Math.max( 5, vuoCfg.bgSwap || 30 ), anim: ea, zoom: ( ea !== 'none' ), cssmode: css, fade: ( vuoCfg.bgFade !== false ) };
	vuoRun( 'if VUO_SetBackground then VUO_SetBackground(%s) end', JSON.stringify( { on: ( css ? [] : on ), opts: opts } ) );
	vuoCssBgApply();
}

var vuoCssKey = null;
function vuoCssBgApply()
{
	var L = vuoBgEnsure(), bg = L[0], bg2 = L[1], ov = L[2];
	var on = vuoBgOn(), css = vuoCssBg();

	var show = css && !window.vuoLastInGame;
	window.vuoCssBgShown = null;

	if ( vuoBgCycle.timer )
	{
		clearInterval( vuoBgCycle.timer );
		vuoBgCycle.timer = null;
	}

	bg.style.display = bg2.style.display = ov.style.display = show ? 'block' : 'none';

	if ( !css )
	{
		vuoCssKey = null;
		vuoBgSet( bg, '' );
		vuoBgSet( bg2, '' );
		bg.className = bg2.className = 'vuo-bg-layer';
		return;
	}

	var anim = vuoAnimEff();
	vuoBlurPx = vuoCfg.bgBlurOn ? Math.round( ( vuoCfg.bgBlur || 0 ) * vuoVH() * 0.024 ) : 0;

	for ( var i = 0; i < 2; i++ )
	{
		var el = ( i ? bg2 : bg );
		el.className = 'vuo-bg-layer vuo-bg-blurred vuo-bganim-' + anim;
		el.classList.toggle( 'vuo-bg-video', !!el.querySelector( 'video.vuo-bg-vid' ) );
		el.style.filter = '';
		var inner = vuoBgInner( el );
		inner.style.width = inner.style.height = inner.style.transform = inner.style.filter = '';
	}

	var key = on.join( '|' );
	if ( key !== vuoCssKey )
	{
		vuoCssKey = key;
		vuoBgCycle.idx = 0;
		vuoBgCycle.layer = 0;
		bg.style.transition = 'none';
		bg2.style.transition = 'none';
		bg.style.backgroundImage = '';
		bg2.style.backgroundImage = '';
		bg.style.opacity = '1';
		bg2.style.opacity = '0';
		vuoBgSet( bg, on[0] );
		vuoBgSet( bg2, '' );
	}

	if ( on.length > 1 ) vuoBgCycle.timer = setInterval( vuoBgNext, Math.max( 5, vuoCfg.bgSwap || 30 ) * 1000 );
	vuoBgBlurAll();
	vuoBgVideoTick();
}

function vuoBgNext()
{
	var on = vuoBgOn();
	if ( on.length < 2 ) return;
	var layers = [ document.getElementById( 'vuo_bg' ), document.getElementById( 'vuo_bg2' ) ];
	if ( !layers[0] || !layers[1] ) return;
	vuoBgCycle.idx = ( vuoBgCycle.idx + 1 ) % on.length;
	var show = 1 - vuoBgCycle.layer, cur = layers[ vuoBgCycle.layer ], nxt = layers[show];
	var fade = ( vuoCfg.bgFade !== false );
	nxt.style.transition = fade ? 'opacity 1.2s ease' : 'none';
	cur.style.transition = fade ? 'opacity 1.2s ease' : 'none';
	nxt.style.opacity = '1';
	cur.style.opacity = '0';
	vuoBgSet( nxt, on[ vuoBgCycle.idx ] );
	vuoBgCycle.layer = show;
	vuoBgVideoTick();
	clearTimeout( vuoBgCycle.freeT );
	vuoBgCycle.freeT = setTimeout( function()
	{
		if ( cur.style.opacity === '0' ) vuoBgSet( cur, '' );
	}, fade ? 1400 : 50 );
}

var VUO_LIVE_NAMES = {
	gm_construct: 'Garry\'s Mod: Construct', gm_flatgrass: 'Garry\'s Mod: Flatgrass', background01: 'Half-Life 2: Station',
	background02: 'Half-Life 2: Canals', background03: 'Half-Life 2: Ravenholm', background04: 'Half-Life 2: Coast',
	background05: 'Half-Life 2: Nova Prospekt', background06: 'Half-Life 2: City 17', background07: 'Half-Life 2: Citadel'
};

var VUO_HL2_SCENES = [ 'background01', 'background02', 'background03', 'background04', 'background05', 'background06', 'background07' ];
function vuoStRenderLive()
{
	var sel = vuoEl( 'vuo_st_livemap' );
	if ( !sel ) return;
	var list = vuoSt.liveMaps || [], h = '<option value="random" data-l="livebg_random">' + vuoT( 'livebg_random' ) + '</option>', locked = false, i,
		m;
	for ( i = 0; i < list.length; i++ )
	{
		m = String( list[i] ).replace( /[^A-Za-z0-9_\-]/g, '' );
		if ( VUO_HL2_SCENES.indexOf( m ) < 0 )
			h += '<option value="' + m + '">' + ( VUO_LIVE_NAMES[m] || m ) + '</option>';
	}

	for ( i = 0; i < VUO_HL2_SCENES.length; i++ )
	{
		m = VUO_HL2_SCENES[i];
		var ok = list.indexOf( m ) >= 0;
		if ( !ok ) locked = true;
		h += '<option value="' + m + '"' + ( ok ? '' : ' disabled' ) + '>' + VUO_LIVE_NAMES[m] + '</option>';
	}

	sel.innerHTML = h;
	var want = vuoCfg.liveBgMap || 'random';
	sel.value = ( want === 'random' || list.indexOf( want ) >= 0 ) ? want : 'random';
	var note = vuoEl( 'vuo_st_livenote' );
	if ( note )
	{
		var key = ( vuoSt.liveHl2 === 'off' ) ? 'livebg_hl2_off' : 'livebg_hl2_none';
		note.setAttribute( 'data-l', key );
		note.textContent = vuoT( key );
		note.style.display = ( locked && vuoSt.liveHl2 ) ? '' : 'none';
	}

	vuoDdSync();
}

function vuoLiveRefresh()
{
	vuoRun( 'if VUO_LiveBGRefresh then VUO_LiveBGRefresh() end' );
}

window.vuoSetLiveMaps = function( list, hl2 )
{
	vuoSt.liveMaps = list || [];
	vuoSt.liveHl2 = hl2 || '';
	vuoStRenderLive();
};

window.vuoLiveBg = function( on )
{
	window.vuoLiveOn = !!on;
	window.vuoLiveAt = Date.now();
	document.body.classList.toggle( 'vuo-live-on', !!on );
};

window.vuoSetBackgrounds = function( list )
{
	vuoSt.bgs = list || [];
	vuoSt.bgsKnown = true;
	if ( vuoBgPrune() )
	{
		vuoApplyBg();
		vuoStSync();
		vuoSaveCfg();
	}

	vuoStRenderBg();
};

window.vuoSetDefaultBackgrounds = function( list )
{
	vuoSt.defbgs = list || [];
	vuoSt.defKnown = true;
	if ( vuoBgPrune() )
	{
		vuoApplyBg();
		vuoStSync();
		vuoSaveCfg();
	}

	vuoStRenderBg();
};

function vuoBgPrune()
{
	if ( !vuoSt.bgsKnown || !vuoSt.defKnown || !Array.isArray( vuoCfg.bgOn ) || !vuoCfg.bgOn.length ) return false;
	var ok = {}, i;
	for ( i = 0; i < vuoSt.bgs.length; i++ ) ok[ vuoSt.bgs[i].url ] = 1;
	for ( i = 0; i < vuoSt.defbgs.length; i++ ) ok[ vuoSt.defbgs[i].url ] = 1;
	var keep = vuoCfg.bgOn.filter( function( u ) { return !!ok[u]; } );
	if ( keep.length === vuoCfg.bgOn.length ) return false;
	vuoCfg.bgOn = keep;
	return true;
}
