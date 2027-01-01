var vuoFonts = [];
function vuoInjectFonts()
{
	var st = vuoEl( 'vuo_fonts_css' );
	if ( !st )
	{
		st = document.createElement( 'style' );
		st.id = 'vuo_fonts_css';
		document.head.appendChild( st );
	}

	var css = '';
	for ( var i = 0; i < vuoFonts.length; i++ )
	{
		vuoFonts[i].family = 'VUOFont' + i;
		css += '@font-face{font-family:"' + vuoFonts[i].family + '";src:url("' + vuoFonts[i].url + '");font-display:swap;}';
	}

	st.textContent = css;
}

function vuoApplyFont()
{
	var base = "'Roboto','Segoe UI','Noto Sans','Helvetica Neue',Arial,'Microsoft YaHei','PingFang SC',sans-serif", fam = '';
	for ( var i = 0; i < vuoFonts.length; i++ )
	{
		if ( vuoFonts[i].name === vuoCfg.font )
		{
			fam = '"' + ( vuoFonts[i].family || 'VUOFont' + i ) + '",';
			break;
		}
	}

	var d = document.documentElement;
	d.style.setProperty( '--vuo-font', ( vuoCfg.font && fam ) ? ( fam + base ) : base );
	d.style.setProperty( '--vuo-menu-fontsize', ( vuoCfg.menuFontSize || 24 ) + 'px' );
	d.style.setProperty( '--vuo-menu-spacing', ( vuoCfg.menuSpacing == null ? 0.04 : vuoCfg.menuSpacing ) + 'em' );
}

window.vuoSetFonts = function( list )
{
	vuoFonts = list || [];
	vuoInjectFonts();
	vuoApplyFont();
	vuoStRenderFonts();
};

function vuoStRenderFonts()
{
	var sel = vuoEl( 'vuo_st_font' );
	if ( !sel ) return;
	var h = '<option value="">' + vuoT( 'font_default' ) + ' (Roboto)</option>';
	for ( var i = 0; i < vuoFonts.length; i++ )
	{
		var nm = vuoFonts[i].name;
		h += '<option value="' + vuoEsc( nm ) + '"' + ( vuoCfg.font === nm ? ' selected' : '' ) + '>' + vuoEsc( nm ) + '</option>';
	}

	sel.innerHTML = h;
	sel.value = vuoCfg.font || '';
}

var vuoDd = { open: null };
function vuoDdLabel( sel )
{
	var o = sel.options[ sel.selectedIndex ];
	return o ? o.textContent : '';
}

function vuoDdSync()
{
	var w = document.querySelectorAll( '.vuo-dd' );
	for ( var i = 0; i < w.length; i++ )
	{
		var t = vuoDdLabel( w[i]._vuoSel );
		if ( w[i]._vuoLbl.textContent !== t ) w[i]._vuoLbl.textContent = t;
	}
}

function vuoDdClose()
{
	var o = vuoDd.open;
	if ( !o ) return;
	vuoDd.open = null;
	o.wrap.classList.remove( 'vuo-open' );
	if ( o.list.parentNode ) o.list.parentNode.removeChild( o.list );
}

document.addEventListener( 'keydown', function( e )
{
	if ( e.key !== 'Escape' && e.keyCode !== 27 ) return;
	var ae = document.activeElement;
	if ( ae && ae.id === 'vuo_mp_search' && ae.value )
	{
		ae.value = '';
		vuoMusic.filter = '';
		vuoMusicRenderList();
		e.preventDefault();
		return;
	}

	if ( ae && ae.id === 'vuo_st_search' )
	{
		if ( ae.value )
		{
			ae.value = '';
			vuoStSearchHide();
			e.preventDefault();
			return;
		}

		ae.blur();
	}

	if ( vuoNpIsOpen() )
	{
		vuoNpClose();
		vuoUiPlay( 'back' );
		e.preventDefault();
		return;
	}

	if ( vuoDd.open )
	{
		vuoDdClose();
		vuoUiPlay( 'back' );
		e.preventDefault();
		return;
	}

	if ( vuoSt.open )
	{
		vuoStToggle();
		vuoUiPlay( 'back' );
		e.preventDefault();
		return;
	}

	if ( vuoMusic.open )
	{
		if ( ae && ae.blur ) ae.blur();
		vuoMusicToggle();
		vuoUiPlay( 'back' );
		e.preventDefault();
	}
} );

var VUO_QBOX = 'input.search_bar, input.search, input.gm_search, input.searchbox, #vuo_mp_search, #vuo_st_search', vuoQOver = null;
function vuoQHit( e )
{
	var t = e.target;
	if ( !t || !t.matches || !t.value || !t.matches( VUO_QBOX ) ) return null;
	var r = vuoRect( t );
	return e.clientX / vuoEvtK >= r.right - 24 ? t : null;
}

document.addEventListener( 'mousemove', function( e )
{
	var t = vuoQHit( e );
	if ( t === vuoQOver ) return;
	if ( vuoQOver ) vuoQOver.classList.remove( 'vuo-qx' );
	vuoQOver = t;
	if ( t )
	{
		t.classList.add( 'vuo-qx' );
		vuoUiPlay( 'focus' );
	}
} );

document.addEventListener( 'mousedown', function( e )
{
	if ( e.button ) return;
	var t = vuoQHit( e );
	if ( !t ) return;
	e.preventDefault();
	t.value = '';
	t.classList.remove( 'vuo-qx' );
	vuoQOver = null;
	t.dispatchEvent( new Event( 'input', { bubbles: true } ) );
	t.focus();
	vuoUiPlay( 'accept' );
} );

function vuoDdPlace()
{
	var o = vuoDd.open;
	if ( !o ) return;
	var br = vuoRect( o.wrap ), W = vuoVW(), H = vuoVH(), g = 6;
	o.list.style.minWidth = br.width + 'px';
	var lw = o.list.offsetWidth, lh = o.list.offsetHeight;
	var left = Math.max( g, Math.min( br.left, W - lw - g ) );
	var top = br.bottom + 4;
	if ( top + lh > H - g ) top = Math.max( g, br.top - lh - 4 );
	o.list.style.left = left + 'px';
	o.list.style.top = top + 'px';
}

function vuoDdOpen( wrap )
{
	vuoDdClose();
	var sel = wrap._vuoSel, list = document.createElement( 'div' );
	list.className = 'vuo-dd-list';
	for ( var i = 0; i < sel.options.length; i++ )
	{
		var d = document.createElement( 'div' );
		d.className = 'vuo-dd-opt' + ( i === sel.selectedIndex ? ' vuo-sel' : '' ) + ( sel.options[i].disabled ? ' vuo-dd-off' : '' );
		d.textContent = sel.options[i].textContent;
		d._vuoVal = sel.options[i].value;
		list.appendChild( d );
	}

	list.addEventListener( 'click', function( e )
	{
		var t = e.target.closest( '.vuo-dd-opt' );
		if ( !t || t.classList.contains( 'vuo-dd-off' ) ) return;
		var changed = ( sel.value !== t._vuoVal );
		sel.value = t._vuoVal;
		vuoDdClose();
		vuoDdSync();
		vuoUiPlay( 'accept' );
		if ( changed ) sel.dispatchEvent( new Event( 'change' ) );
	} );

	vuoPanelSounds( list, '.vuo-dd-opt:not(.vuo-dd-off)', '.vuo-dd-none' );
	document.body.appendChild( list );
	vuoDd.open = { wrap: wrap, list: list };
	wrap.classList.add( 'vuo-open' );
	vuoDdPlace();
	var cur = list.querySelector( '.vuo-sel' );
	if ( cur ) list.scrollTop = Math.max( 0, cur.offsetTop - list.clientHeight / 2 + cur.offsetHeight / 2 );
}

function vuoDropdown( sel )
{
	if ( sel._vuoDd ) return;
	sel._vuoDd = true;
	var wrap = document.createElement( 'div' );
	wrap.className = 'vuo-dd';
	sel.parentNode.insertBefore( wrap, sel );
	wrap.appendChild( sel );
	var b = document.createElement( 'div' );
	b.className = 'vuo-dd-btn';
	b.innerHTML = '<span class="vuo-dd-label"></span>' +
		'<svg class="vuo-dd-chev" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 3.8L5 6.6l2.8-2.8"/></svg>';
	wrap.appendChild( b );
	wrap._vuoSel = sel;
	wrap._vuoLbl = b.firstChild;
	b.addEventListener( 'click', function()
	{
		if ( vuoDd.open && vuoDd.open.wrap === wrap )
		{
			vuoDdClose();
			vuoUiPlay( 'back' );
		}
		else
		{
			vuoDdOpen( wrap );
			vuoUiPlay( 'accept' );
		}
	} );

	vuoDdSync();
}

var VUO_EDGE = '.vuo-st-body, .vuo-st-bglist, .vuo-mp-list, .vuo-mp-body, gamesettings .scrollable';
function vuoEdge( el )
{
	var max = el.scrollHeight - el.clientHeight, t = el.scrollTop, on = max > 2 && el.clientHeight > 60 &&
		/auto|scroll/.test( getComputedStyle( el ).overflowY );
	if ( on )
	{
		el.style.setProperty( '--vuo-et', Math.max( 0, Math.min( 18, t ) ) + 'px' );
		el.style.setProperty( '--vuo-eb', Math.max( 0, Math.min( 18, max - t ) ) + 'px' );
	}

	el.classList.toggle( 'vuo-edge', on );
}

function vuoEdgeTick()
{
	if ( !vuoSt.open && !vuoMusic.open && !document.querySelector( 'gamesettings' ) ) return;
	var e = document.querySelectorAll( VUO_EDGE );
	for ( var i = 0; i < e.length; i++ )
		if ( e[i].offsetParent || e[i].getClientRects().length ) vuoEdge( e[i] );
}

document.addEventListener( 'scroll', function( e )
{
	var t = e.target;
	if ( t && t.matches && t.matches( VUO_EDGE ) ) vuoEdge( t );
}, true );

function vuoDdTick()
{
	if ( vuoSt.open ) vuoDdSync();
	var o = vuoDd.open;
	if ( !o ) return;
	if ( !vuoSt.open || !o.wrap.offsetParent ) vuoDdClose();
	else vuoDdPlace();
}

document.addEventListener( 'mousedown', function( e )
{
	if ( vuoDd.open && !e.target.closest( '.vuo-dd-list' ) && !e.target.closest( '.vuo-dd' ) ) vuoDdClose();
}, true );

function vuoStBuild()
{
	if ( vuoSt.built ) return;
	vuoSt.built = true;
	var right = vuoMusicRightSide();
	var g = document.createElement( 'div' );
	g.id = 'vuo_settings_btn';
	g.className = 'vuo-corner-btn';
	g.style.cssText = [ 'position:fixed', 'top:5px', 'right:5px', 'z-index:9999', 'display:flex', 'align-items:center', 'box-sizing:border-box',
		'height:40px', 'padding:0 10px 0 12px', 'cursor:pointer', 'white-space:nowrap', 'user-select:none', 'opacity:0.45' ].join( ';' );
	g.innerHTML = vuoIcon( 'settings' ) +
		'<span id="vuo_st_label" class="vuo-navlabel" style="margin-left:7px;"></span>';
	g.querySelector( '#vuo_st_label' ).textContent = vuoNavLabel( 'settings' );
	g.addEventListener( 'mouseenter', function() { vuoUiPlay( 'focus' ); } );
	g.addEventListener( 'click', function()
	{
		vuoStToggle();
		vuoUiPlay( vuoSt.open ? 'accept' : 'back' );
	} );

	document.body.appendChild( g );
	vuoSt.btn = g;

	var p = document.createElement( 'div' );
	p.id = 'vuo_settings_panel';
	p.style.right = '5px';
	p.innerHTML =
		'<div class="vuo-st-head"><span class="vuo-st-title">' + vuoIcon( 'settings' ) + 'Vanilla UI+</span><label class="vuo-st-searchrow">' +
			vuoMpIco( 'search' ) + '<input id="vuo_st_search" class="vuo-st-search" type="text" spellcheck="false" autocomplete="off" placeholder="Search&hellip;"></label><span id="vuo_st_close" class="vuo-st-close">' + vuoMpIco( 'close' ) + '</span></div>' +
		'<div class="vuo-st-tabs"><div class="vuo-st-tab vuo-on" data-t="appear"><span data-l="tab_appear">Appearance</span></div>' +
			'<div class="vuo-st-tab" data-t="music"><span data-l="music">Music</span></div>' +
			'<div class="vuo-st-tab" data-t="bg"><span data-l="tab_bg">Background</span></div>' +
			'<div class="vuo-st-tab" data-t="layout"><span data-l="tab_layout">Layout</span></div>' +
			'<div class="vuo-st-tab" data-t="about"><span data-l="tab_about">About</span></div></div>' +
		'<div class="vuo-st-body">' +
			'<div class="vuo-st-page vuo-on" data-p="appear">' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="cap_display">Display</span>' +
					'<span id="vuo_st_dspreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div class="vuo-st-row"><span data-l="ui_scale">UI scale</span><select id="vuo_st_uiscale" class="vuo-st-select"></select></div>' +
				'<div class="vuo-st-row"><span data-l="bg_dim">Background dim</span>' +
					'<div id="vuo_st_dim" class="vuo-st-slider"><div id="vuo_st_dimfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="panel_op">Panel opacity</span>' +
					'<div id="vuo_st_panelop" class="vuo-st-slider"><div id="vuo_st_panelopfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="show_tips">Show tips</span><div id="vuo_st_tips" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="cap_colors">Colors</span>' +
					'<span id="vuo_st_colreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div id="vuo_st_presets" class="vuo-st-presets"></div>' +
				'<div class="vuo-st-row vuo-st-colrow"><span data-l="accent1">Primary</span><label class="vuo-st-hex"><i id="vuo_st_hex_b_dot"></i>' +
					'<input id="vuo_st_hex_b" type="text" maxlength="7" spellcheck="false"></label></div>' +
				'<div id="vuo_st_hue_b" class="vuo-st-hue vuo-st-huewide"><div id="vuo_st_hue_b_k" class="vuo-st-hueknob"></div></div>' +
				'<div class="vuo-st-row vuo-st-colrow" id="vuo_st_acc2row"><span data-l="accent2">Secondary</span>' +
					'<label class="vuo-st-hex"><i id="vuo_st_hex_g_dot"></i>' +
					'<input id="vuo_st_hex_g" type="text" maxlength="7" spellcheck="false"></label></div>' +
				'<div id="vuo_st_hue_g" class="vuo-st-hue vuo-st-huewide"><div id="vuo_st_hue_g_k" class="vuo-st-hueknob"></div></div>' +
				'<div class="vuo-st-row"><span data-l="one_color">Use one color</span><div id="vuo_st_onecolor" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row"><span data-l="title_line">Line under page titles</span><div id="vuo_st_titleline" class="vuo-st-seg">' +
					'<div class="vuo-st-segbtn" data-tl="accent" data-l="c_accent">Accent</div>' +
					'<div class="vuo-st-segbtn" data-tl="gray" data-l="c_gray">Gray</div>' +
					'<div class="vuo-st-segbtn" data-tl="off" data-l="rep_off">Off</div></div></div>' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="cap_text">Text</span>' +
					'<span id="vuo_st_txtreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div class="vuo-st-row"><span data-l="font">Font</span><select id="vuo_st_font" class="vuo-st-select"></select></div>' +
				'<div class="vuo-st-row"><span data-l="font_size">Font size</span>' +
					'<div id="vuo_st_fsize" class="vuo-st-slider"><div id="vuo_st_fsizefill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="letter_spacing">Letter spacing</span>' +
					'<div id="vuo_st_fspace" class="vuo-st-slider"><div id="vuo_st_fspacefill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="hover_effect">Hover effect</span>' +
					'<div id="vuo_st_hover" class="vuo-st-seg"><div class="vuo-st-segbtn" data-hv="vuo">Vanilla UI+</div>' +
					'<div class="vuo-st-segbtn" data-hv="vanilla" data-l="lo_vanilla">Vanilla</div></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_hoverbarrow"><span data-l="accent_bar">Accent bar</span>' +
					'<div id="vuo_st_hoverbar" class="vuo-st-toggle"></div></div>' +
				vuoTipOpen( 'fonts' ) + '<div class="vuo-st-hint vuo-st-copy" id="vuo_st_fonthint" title="Click to copy the path from your Steam folder">Drop fonts into<br><b>garrysmod/materials/vuo_fonts/</b><br><span class="vuo-mp-fmt">.ttf / .otf</span></div><div class="vuo-st-hint vuo-mp-msg" id="vuo_st_fontmsg"></div>' + VUO_TIP_END +
			'</div>' +
			'<div class="vuo-st-page" data-p="music">' +
				'<div class="vuo-st-cap" data-l="music">Music</div>' +
				'<div class="vuo-st-row"><span data-l="enable_music">Enable music player</span>' +
					'<div id="vuo_st_music" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_autoplayrow"><span data-l="play_on_open">Play when the menu opens</span>' +
					'<div id="vuo_st_autoplay" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_stopjoinrow"><span data-l="stop_on_join">Stop music when joining</span>' +
					'<div id="vuo_st_stopjoin" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_nptoastrow"><span data-l="np_toast">Now playing popup</span>' +
					'<div id="vuo_st_nptoast" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-cap" data-l="cap_sounds">Sounds</div>' +
				'<div class="vuo-st-row"><span data-l="custom_sounds">Custom UI sounds</span>' +
					'<div id="vuo_st_sounds" class="vuo-st-toggle"></div></div>' +
				vuoTipOpen( 'sounds' ) + '<div class="vuo-st-hint vuo-st-copy" id="vuo_st_sndhint" title="Click to copy the path from your Steam folder">Drop sounds named <b>hover</b>, <b>click</b> and <b>back</b> into<br><b>garrysmod/sound/vuo_sounds/</b><br><span class="vuo-mp-fmt">.mp3 / .ogg / .wav</span></div><div class="vuo-st-hint vuo-mp-msg" id="vuo_st_sndmsg"></div>' + VUO_TIP_END +
			'</div>' +
			'<div class="vuo-st-page" data-p="bg">' +
				'<div class="vuo-st-cap" data-l="cap_images">Images</div>' +
				'<div class="vuo-st-hint" id="vuo_st_bghint" data-l="bg_hint">Enable as many backgrounds as you like, or leave them all off to use the game\'s own.</div>' +
				'<div class="vuo-st-hint" id="vuo_st_vidnote" data-l="bg_video" style="display:none">Videos use more CPU. Animation, blur and the live background are off while a video is selected.</div>' +
				'<div id="vuo_st_bglist" class="vuo-st-bglist"></div>' +
				'<div class="vuo-st-cap" data-l="cap_effects">Effects</div>' +
				'<div class="vuo-st-row" id="vuo_st_bganimrow"><span data-l="animation">Animation</span><div id="vuo_st_bganim" class="vuo-st-seg">' +
					'<div class="vuo-st-segbtn" data-an="none" data-l="an_none">None</div>' +
					'<div class="vuo-st-segbtn" data-an="zoom" data-l="an_zoom">Zoom</div>' +
					'<div class="vuo-st-segbtn" data-an="pan" data-l="an_pan">Pan</div>' +
					'<div class="vuo-st-segbtn" data-an="float" data-l="an_float">Float</div></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_bgbluronrow"><span data-l="blur">Blur</span>' +
					'<div id="vuo_st_bgbluron" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_bgblurrow"><span data-l="strength">Strength</span>' +
					'<div id="vuo_st_bgblur" class="vuo-st-slider"><div id="vuo_st_bgblurfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-hint" id="vuo_st_fxnote" data-l="fx_default" style="display:none">Animation and blur don&#39;t work on the game&#39;s own moving background. Pick an image to use them.</div>' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="cap_menu">Menu</span>' +
					'<span id="vuo_st_shadereset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div class="vuo-st-row"><span data-l="menu_shade">Darken</span><div id="vuo_st_menushade" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_shaderow"><span data-l="strength">Strength</span>' +
					'<div id="vuo_st_shade" class="vuo-st-slider"><div id="vuo_st_shadefill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="cap_slideshow">Slideshow</span>' +
					'<span id="vuo_st_slidereset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div class="vuo-st-hint" data-l="slideshow_hint">When more than one image is selected, the background switches to the next one after each interval. Crossfade makes the switch smooth.</div>' +
				'<div class="vuo-st-row" id="vuo_st_bgswaprow"><span data-l="swap_interval">Swap interval</span>' +
					'<div id="vuo_st_bgswap" class="vuo-st-slider"><div id="vuo_st_bgswapfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_bgfaderow"><span data-l="crossfade">Crossfade</span>' +
					'<div id="vuo_st_bgfade" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-cap" data-l="cap_livebg">Live background</div>' +
				'<div class="vuo-st-hint" data-l="livebg_hint">Experimental. Loads a map behind the menu with its sounds. Addons load with it, so it can take a moment.</div>' +
				'<div class="vuo-st-row"><span data-l="livebg_on">Enable live background</span>' +
					'<div id="vuo_st_livebg" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_livemaprow"><span data-l="livebg_map">Map</span>' +
					'<select id="vuo_st_livemap" class="vuo-st-select"><option value="random" data-l="livebg_random">Random</option></select></div>' +
				'<div class="vuo-st-hint vuo-st-livenote" id="vuo_st_livenote" style="display:none"></div>' +
			'</div>' +
			'<div class="vuo-st-page" data-p="layout">' +
				'<div class="vuo-st-cap" data-l="menu_layout">Menu layout</div>' +
				'<div class="vuo-st-row"><span data-l="preset">Preset</span><select id="vuo_st_preset" class="vuo-st-select">' +
					'<option value="centered" data-l="lo_centered">Centered</option><option value="vanilla" data-l="lo_vanilla">Vanilla</option>' +
					'<option value="vanillaright" data-l="lo_vanillaright">Vanilla Right</option><option value="gmod10">GMod 10</option>' +
					'<option value="cinematic" data-l="lo_cinematic">Horizontal</option>' +
					'<option value="modern" data-l="lo_modern">Modern</option></select></div>' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="main_menu_text">Main menu text</span>' +
					'<span id="vuo_st_btnreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div class="vuo-st-row"><span data-l="idle_anim">Idle animation</span><div id="vuo_st_textidle" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row"><span data-l="horizontal">Horizontal</span>' +
					'<div id="vuo_st_btnx" class="vuo-st-slider"><div id="vuo_st_btnxfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="vertical">Vertical</span>' +
					'<div id="vuo_st_btny" class="vuo-st-slider"><div id="vuo_st_btnyfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="alignment">Alignment</span><div id="vuo_st_malign" class="vuo-st-seg">' +
					'<div class="vuo-st-segbtn" data-al="left" data-l="al_left">Left</div>' +
					'<div class="vuo-st-segbtn" data-al="center" data-l="al_center">Center</div>' +
					'<div class="vuo-st-segbtn" data-al="right" data-l="al_right">Right</div></div></div>' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="logo">Logo</span>' +
					'<span id="vuo_st_logoreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div class="vuo-st-row"><span data-l="show_logo">Show</span><div id="vuo_st_logohide" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_logoidlerow"><span data-l="idle_anim">Idle animation</span>' +
					'<div id="vuo_st_logoidle" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row"><span data-l="horizontal">Horizontal</span>' +
					'<div id="vuo_st_logox" class="vuo-st-slider"><div id="vuo_st_logoxfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="vertical">Vertical</span>' +
					'<div id="vuo_st_logoy" class="vuo-st-slider"><div id="vuo_st_logoyfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row" id="vuo_st_lalignrow"><span data-l="alignment">Alignment</span><div id="vuo_st_lalign" class="vuo-st-seg">' +
					'<div class="vuo-st-segbtn" data-la="left" data-l="al_left">Left</div>' +
					'<div class="vuo-st-segbtn" data-la="center" data-l="al_center">Center</div>' +
					'<div class="vuo-st-segbtn" data-la="right" data-l="al_right">Right</div></div></div>' +
				'<div class="vuo-st-row"><span data-l="size">Size</span><div id="vuo_st_logos" class="vuo-st-slider">' +
					'<div id="vuo_st_logosfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-cap vuo-st-caprow"><span data-l="navbar">Navbar</span>' +
					'<span id="vuo_st_navreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
				'<div class="vuo-st-row"><span data-l="idle_anim">Idle animation</span><div id="vuo_st_navidle" class="vuo-st-toggle"></div></div>' +
				'<div class="vuo-st-row"><span data-l="nav_button">Button</span><select id="vuo_st_navtarget" class="vuo-st-select">' +
					'<option value="problems" data-l="t_problems">Problems</option><option value="games" data-l="t_games">Games</option>' +
					'<option value="gamemode" data-l="t_gamemode">Gamemode</option><option value="lang" data-l="t_lang">Language</option>' +
					'<option value="news" data-l="t_news">News</option><option value="settings" data-l="settings">Settings</option>' +
					'<option value="music" data-l="music">Music</option></select></div>' +
				'<div class="vuo-st-row"><span data-l="horizontal">Horizontal</span>' +
					'<div id="vuo_st_navx" class="vuo-st-slider"><div id="vuo_st_navxfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="vertical">Vertical</span>' +
					'<div id="vuo_st_navy" class="vuo-st-slider"><div id="vuo_st_navyfill" class="vuo-st-sfill"></div></div></div>' +
				'<div class="vuo-st-row"><span data-l="icons_only">Icons only</span><div id="vuo_st_navicons" class="vuo-st-toggle"></div></div>' +
				'<div id="vuo_st_ldsec">' +
					'<div class="vuo-st-cap vuo-st-caprow"><span data-l="loading_screen">Loading screen</span>' +
						'<span id="vuo_st_ldreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
					'<div class="vuo-st-row"><span data-l="box_color">Box color</span><div id="vuo_st_ldbox" class="vuo-st-seg">' +
						'<div class="vuo-st-segbtn" data-lb="black" data-l="c_black">Black</div>' +
						'<div class="vuo-st-segbtn" data-lb="dark" data-l="c_darkgray">Dark gray</div>' +
						'<div class="vuo-st-segbtn" data-lb="gray" data-l="c_gray">Gray</div></div></div>' +
					'<div class="vuo-st-row"><span data-l="box_op">Box opacity</span>' +
						'<div id="vuo_st_ldop" class="vuo-st-slider"><div id="vuo_st_ldopfill" class="vuo-st-sfill"></div></div></div>' +
					'<div class="vuo-st-subcap vuo-st-caprow"><span data-l="progress_bar">Progress bar</span>' +
						'<span id="vuo_st_ldbarreset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
					'<div class="vuo-st-row"><span data-l="ld_style">Style</span><div id="vuo_st_ldstyle" class="vuo-st-seg">' +
						'<div class="vuo-st-segbtn" data-ls="round" data-l="ls_round">Round</div>' +
						'<div class="vuo-st-segbtn" data-ls="square" data-l="ls_square">Square</div>' +
						'<div class="vuo-st-segbtn" data-ls="blocks" data-l="ls_blocks">Blocks</div></div></div>' +
					'<div class="vuo-st-row"><span data-l="width">Width</span><div id="vuo_st_ldw" class="vuo-st-slider">' +
						'<div id="vuo_st_ldwfill" class="vuo-st-sfill"></div></div></div>' +
					'<div class="vuo-st-row"><span data-l="bar_thickness">Thickness</span>' +
						'<div id="vuo_st_ldb" class="vuo-st-slider"><div id="vuo_st_ldbfill" class="vuo-st-sfill"></div></div></div>' +
					'<div class="vuo-st-row"><span data-l="text_size">Text size</span>' +
						'<div id="vuo_st_ldt" class="vuo-st-slider"><div id="vuo_st_ldtfill" class="vuo-st-sfill"></div></div></div>' +
					'<div class="vuo-st-row"><span data-l="alignment">Alignment</span><div id="vuo_st_ldpos" class="vuo-st-seg">' +
						'<div class="vuo-st-segbtn" data-lp="left" data-l="al_left">Left</div>' +
						'<div class="vuo-st-segbtn" data-lp="center" data-l="al_center">Center</div>' +
						'<div class="vuo-st-segbtn" data-lp="right" data-l="al_right">Right</div></div></div>' +
					'<div class="vuo-st-row"><span data-l="vertical">Vertical</span>' +
						'<div id="vuo_st_ldy" class="vuo-st-slider"><div id="vuo_st_ldyfill" class="vuo-st-sfill"></div></div></div>' +
					'<div class="vuo-st-subcap vuo-st-caprow"><span data-l="server_info">Server info</span>' +
						'<span id="vuo_st_ldinforeset" class="vuo-st-link vuo-st-capreset" data-l="reset">Reset</span></div>' +
					'<div class="vuo-st-row"><span data-l="corners">Corners</span><div id="vuo_st_ldicorner" class="vuo-st-seg">' +
						'<div class="vuo-st-segbtn" data-lic="round" data-l="ls_round">Round</div>' +
						'<div class="vuo-st-segbtn" data-lic="square" data-l="ls_square">Square</div></div></div>' +
					'<div class="vuo-st-row"><span data-l="size">Size</span><div id="vuo_st_ldis" class="vuo-st-slider">' +
						'<div id="vuo_st_ldisfill" class="vuo-st-sfill"></div></div></div>' +
					'<div class="vuo-st-row"><span data-l="alignment">Alignment</span><div id="vuo_st_ldipos" class="vuo-st-seg">' +
						'<div class="vuo-st-segbtn" data-lip="left" data-l="al_left">Left</div>' +
						'<div class="vuo-st-segbtn" data-lip="center" data-l="al_center">Center</div>' +
						'<div class="vuo-st-segbtn" data-lip="right" data-l="al_right">Right</div></div></div>' +
					'<div class="vuo-st-row"><span data-l="vertical">Vertical</span>' +
						'<div id="vuo_st_ldiy" class="vuo-st-slider"><div id="vuo_st_ldiyfill" class="vuo-st-sfill"></div></div></div>' +
				'</div>' +
			'</div>' +
			'<div class="vuo-st-page" data-p="about">' +
				'<div class="vuo-st-abouthead"><span class="vuo-st-abouttitle">Vanilla UI+ v' + VUO_VERSION + ' - <span id="vuo_st_build">' +
					vuoBuildDate( VUO_BUILD ) + '</span></span><span class="vuo-st-by">' +
					'<span data-l="made_by">Made by</span> <b id="vuo_st_author" class="vuo-st-link">Qude</b></span></div>' +
				'<div class="vuo-st-about" data-l="about_desc">A redesigned main menu. Pick your own layout, fonts, backgrounds and music.</div>' +
				'<div class="vuo-st-about vuo-st-thanks" data-l="about_thanks">Thanks for all the support so far!</div>' +
				'<div class="vuo-st-updrow"><span id="vuo_st_updstate" class="vuo-st-updstate"></span>' +
					'<span id="vuo_st_updcheck" class="vuo-st-link" data-l="upd_check">Check for updates</span></div>' +
				'<div class="vuo-st-aboutlinks"><span id="vuo_st_gh" class="vuo-st-link">GitHub</span>' +
					'<span id="vuo_st_steam" class="vuo-st-link">Steam</span>' +
					'<span id="vuo_st_support" class="vuo-st-link" data-l="support">Support</span></div>' +
			'</div>' +
		'</div>';

	document.body.appendChild( p );
	vuoSt.panel = p;
	vuoLocApply();
	p.addEventListener( 'click', function( e )
	{
		var c = e.target.closest( '.vuo-st-cap' );
		if ( !c || e.target.closest( '.vuo-st-link' ) ) return;
		var k = vuoCapKey( c );
		if ( !k ) return;
		var fl = vuoFoldList().slice(), i = fl.indexOf( k );
		if ( i >= 0 ) fl.splice( i, 1 );
		else fl.push( k );
		vuoCfg.stFold = fl;
		vuoFoldApply();
		vuoSaveCfg();
		vuoUiPlay( i >= 0 ? 'accept' : 'back' );
	} );

	vuoWrapSounds();
	vuoPanelSounds( p,
		'.vuo-st-tab,.vuo-sw,.vuo-st-segbtn,.vuo-st-toggle,.vuo-st-link,.vuo-st-folder,.vuo-st-bg,.vuo-st-close,.vuo-dd-btn,.vuo-st-preset,.vuo-st-searchrow,.vuo-st-sit,.vuo-st-tiphead',
		'.vuo-st-tab,.vuo-sw,.vuo-st-segbtn,.vuo-st-link' );
	vuoStSearchBind( p );
	p.addEventListener( 'click', vuoTipClick );
	var vuoSels = p.querySelectorAll( 'select.vuo-st-select' );
	for ( var si = 0; si < vuoSels.length; si++ ) vuoDropdown( vuoSels[si] );
	var tabs = p.querySelectorAll( '.vuo-st-tab' );
	for ( var i = 0; i < tabs.length; i++ )
	{
		tabs[i].addEventListener( 'click', function() { vuoStTab( this.getAttribute( 'data-t' ) ); } );
	}

	vuoEl( 'vuo_st_close' ).addEventListener( 'click', function()
	{
		vuoUiPlay( 'back' );
		vuoStToggle();
	} );

	vuoSliderBind( 'vuo_st_dim', function( f )
	{
		vuoCfg.dim = Math.round( f * 0.85 * 1000 ) / 1000;
		vuoApplyDim();
	} );

	vuoSliderBind( 'vuo_st_panelop', function( f )
	{
		vuoCfg.panelOp = Math.round( ( 0.3 + f * 0.65 ) * 1000 ) / 1000;
		vuoApplyPanelOp();
	} );

	var ba = vuoEl( 'vuo_st_bganim' );
	if ( ba )
	{
		var bb = ba.querySelectorAll( '.vuo-st-segbtn' );
		for ( var k = 0; k < bb.length; k++ )
		{
			bb[k].addEventListener( 'click', function()
			{
				if ( !vuoBgOn().length || vuoBgOn().some( vuoIsVideo ) ) return;
				vuoCfg.bganim = this.getAttribute( 'data-an' );
				vuoApplyBg();
				vuoStSync();
				vuoSaveCfg();
			} );
		}
	}

	vuoEl( 'vuo_st_music' ).addEventListener( 'click', function()
	{
		vuoCfg.music = !vuoCfg.music;
		vuoApplyMusic();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.music ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_autoplay' ).addEventListener( 'click', function()
	{
		if ( !vuoCfg.music ) return;
		vuoMusicToggleAutoplay();
	} );

	vuoEl( 'vuo_st_stopjoin' ).addEventListener( 'click', function()
	{
		if ( !vuoCfg.music ) return;
		vuoCfg.stopOnJoin = !vuoCfg.stopOnJoin;
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.stopOnJoin ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_nptoast' ).addEventListener( 'click', function()
	{
		if ( !vuoCfg.music ) return;
		vuoCfg.npToast = ( vuoCfg.npToast === false );
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.npToast ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_tips' ).addEventListener( 'click', function()
	{
		vuoCfg.tips = ( vuoCfg.tips === false );
		vuoTipApply();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.tips ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_sounds' ).addEventListener( 'click', function()
	{
		vuoCfg.customSounds = !vuoCfg.customSounds;
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.customSounds ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_font' ).addEventListener( 'change', function()
	{
		vuoCfg.font = this.value;
		vuoApplyFont();
		vuoSaveCfg();
	} );

	var vuoStHl = vuoEl( 'vuo_st_titleline' );
	if ( vuoStHl )
	{
		var hlb = vuoStHl.querySelectorAll( '.vuo-st-segbtn' );
		for ( var hli = 0; hli < hlb.length; hli++ )
		{
			hlb[hli].addEventListener( 'click', function()
			{
				vuoCfg.pageLine = this.getAttribute( 'data-tl' );
				vuoApplyLines();
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
			} );
		}
	}

	var vuoStHover = vuoEl( 'vuo_st_hover' );
	if ( vuoStHover )
	{
		var hvb = vuoStHover.querySelectorAll( '.vuo-st-segbtn' );
		for ( var hk = 0; hk < hvb.length; hk++ )
		{
			hvb[hk].addEventListener( 'click', function()
			{
				vuoCfg.hoverStyle = this.getAttribute( 'data-hv' );
				vuoApplyHover();
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
			} );
		}
	}

	vuoEl( 'vuo_st_hoverbar' ).addEventListener( 'click', function()
	{
		if ( vuoCfg.hoverStyle === 'vanilla' || vuoCfg.menuLayout === 'modern' ) return;
		vuoCfg.hoverBar = !vuoCfg.hoverBar;
		vuoApplyHover();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.hoverBar ? 'accept' : 'back' );
	} );

	vuoSliderBind( 'vuo_st_fsize', function( f )
	{
		vuoCfg.menuFontSize = Math.round( 16 + f * 24 );
		vuoApplyFont();
	} );

	var vuoFontHint = vuoEl( 'vuo_st_fonthint' );
	if ( vuoFontHint )
		vuoFontHint.addEventListener( 'click', function()
		{
			vuoCopyPath( [ 'materials', 'vuo_fonts' ], vuoEl( 'vuo_st_fontmsg' ) );
		} );

	var vuoSndHint = vuoEl( 'vuo_st_sndhint' );
	if ( vuoSndHint )
		vuoSndHint.addEventListener( 'click', function()
		{
			vuoCopyPath( [ 'sound', 'vuo_sounds' ], vuoEl( 'vuo_st_sndmsg' ) );
		} );

	var vuoStScale = vuoEl( 'vuo_st_uiscale' );
	if ( vuoStScale )
		vuoStScale.addEventListener( 'change', function()
		{
			vuoCfg.uiScale = +this.value || 0;
			vuoApplyScale();
			vuoClampAll();
			vuoStSync();
			vuoSaveCfg();
		} );

	vuoSliderBind( 'vuo_st_fspace', function( f )
	{
		vuoCfg.menuSpacing = Math.round( f * 0.2 * 1000 ) / 1000;
		vuoApplyFont();
	} );

	vuoHueBind( 'vuo_st_hue_b', 'vuo_st_hue_b_k', 'blue' );
	vuoHueBind( 'vuo_st_hue_g', 'vuo_st_hue_g_k', 'green' );
	vuoHexBind( 'vuo_st_hex_b', 'blue' );
	vuoHexBind( 'vuo_st_hex_g', 'green' );
	vuoStBuildPresets();
	vuoEl( 'vuo_st_onecolor' ).addEventListener( 'click', function()
	{
		if ( vuoCfg.oneColor )
		{
			vuoCfg.oneColor = false;
			vuoCfg.accentGreen = vuoCfg.accentGreenPrev || '60,200,140';
		}
		else
		{
			vuoCfg.oneColor = true;
			vuoCfg.accentGreenPrev = vuoCfg.accentGreen;
			vuoCfg.accentGreen = vuoCfg.accentBlue;
		}

		vuoApplyAccent();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.oneColor ? 'accept' : 'back' );
	} );

	vuoSliderBind( 'vuo_st_bgswap', function( f )
	{
		vuoCfg.bgSwap = Math.round( 5 + f * 115 );
		vuoApplyBg();
	} );

	vuoEl( 'vuo_st_bgfade' ).addEventListener( 'click', function()
	{
		vuoCfg.bgFade = ( vuoCfg.bgFade === false );
		vuoApplyBg();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.bgFade !== false ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_livebg' ).addEventListener( 'click', function()
	{
		if ( vuoBgOn().some( vuoIsVideo ) ) return;
		vuoCfg.liveBg = !vuoCfg.liveBg;
		vuoCfg.liveBgAuto = false;
		vuoStSync();
		vuoSaveCfg();
		vuoLiveRefresh();
		vuoUiPlay( vuoCfg.liveBg ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_livemap' ).addEventListener( 'change', function()
	{
		vuoCfg.liveBgMap = this.value;
		vuoSaveCfg();
		vuoLiveRefresh();
	} );

	vuoSliderBind( 'vuo_st_bgblur', function( f )
	{
		vuoCfg.bgBlur = Math.round( f * 1000 ) / 1000;
		vuoApplyBg();
	} );

	vuoEl( 'vuo_st_bgbluron' ).addEventListener( 'click', function()
	{
		if ( vuoBgOn().some( vuoIsVideo ) ) return;
		vuoCfg.bgBlurOn = !vuoCfg.bgBlurOn;
		vuoApplyBg();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.bgBlurOn ? 'accept' : 'back' );
	} );

	vuoSliderBind( 'vuo_st_btnx', function( f )
	{
		vuoCfg.loBtnX = Math.round( ( f * 2 - 1 ) * vuoNavRange( 'x' ) );
		vuoApplyLayout();
		vuoClampKeys( 'loBtnX', 'loBtnY', [ VUO_BTN_SEL ], true );
	} );

	vuoSliderBind( 'vuo_st_btny', function( f )
	{
		vuoCfg.loBtnY = Math.round( ( f * 2 - 1 ) * vuoNavRange( 'y' ) );
		vuoApplyLayout();
		vuoClampKeys( 'loBtnX', 'loBtnY', [ VUO_BTN_SEL ], true );
	} );

	vuoSliderBind( 'vuo_st_logox', function( f )
	{
		vuoCfg.loLogoX = Math.round( ( f * 2 - 1 ) * 1000 );
		vuoApplyLayout();
		vuoClampKeys( 'loLogoX', 'loLogoY', [ vuoLogoSel() ], true );
	} );

	vuoSliderBind( 'vuo_st_logoy', function( f )
	{
		vuoCfg.loLogoY = Math.round( ( f * 2 - 1 ) * 1000 );
		vuoApplyLayout();
		vuoClampKeys( 'loLogoX', 'loLogoY', [ vuoLogoSel() ], true );
	} );

	vuoSliderBind( 'vuo_st_logos', function( f )
	{
		vuoCfg.loLogoScale = Math.round( ( 0.3 + f * 2.7 ) * 100 ) / 100;
		vuoApplyLayout();
		vuoClampKeys( 'loLogoX', 'loLogoY', [ vuoLogoSel() ], true );
	} );

	vuoSliderBind( 'vuo_st_navx', function( f )
	{
		var nk = vuoNavKeys();
		vuoCfg[ nk[0] ] = Math.round( ( f * 2 - 1 ) * vuoNavRange( 'x' ) );
		vuoApplyLayout();
		vuoClampKeys( nk[0], nk[1], vuoNavSels( vuoSt.navTarget || 'problems' ), true );
	} );

	vuoSliderBind( 'vuo_st_navy', function( f )
	{
		var nk = vuoNavKeys();
		vuoCfg[ nk[1] ] = Math.round( ( f * 2 - 1 ) * vuoNavRange( 'y' ) );
		vuoApplyLayout();
		vuoClampKeys( nk[0], nk[1], vuoNavSels( vuoSt.navTarget || 'problems' ), true );
	} );

	vuoEl( 'vuo_st_navtarget' ).addEventListener( 'change', function()
	{
		vuoSt.navTarget = this.value;
		vuoStSync();
	} );

	vuoEl( 'vuo_st_navicons' ).addEventListener( 'click', function()
	{
		vuoCfg.navIconsOnly = !vuoCfg.navIconsOnly;
		vuoApplyLayout();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.navIconsOnly ? 'accept' : 'back' );
	} );

	vuoSliderBind( 'vuo_st_shade', function( f )
	{
		vuoCfg.menuShadeStr = Math.round( f * 150 ) / 100;
		vuoApplyShade();
	} );

	vuoEl( 'vuo_st_slidereset' ).addEventListener( 'click', function()
	{
		vuoCfg.bgSwap = 30;
		vuoCfg.bgFade = true;
		vuoApplyBg();
		vuoStSync();
		vuoSaveCfg();
	} );

	vuoEl( 'vuo_st_shadereset' ).addEventListener( 'click', function()
	{
		vuoCfg.menuShade = null;
		vuoCfg.menuShadeStr = 0.5;
		vuoApplyLayout();
		vuoStSync();
		vuoSaveCfg();
	} );

	vuoEl( 'vuo_st_menushade' ).addEventListener( 'click', function()
	{
		vuoCfg.menuShade = !vuoShadeOn();
		vuoApplyLayout();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.menuShade ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_navidle' ).addEventListener( 'click', function()
	{
		vuoCfg.navIdle = !vuoCfg.navIdle;
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.navIdle ? 'accept' : 'back' );
	} );

	var vuoStPreset = vuoEl( 'vuo_st_preset' );
	if ( vuoStPreset )
		vuoStPreset.addEventListener( 'change', function()
		{
			vuoCfg.menuLayout = this.value;
			vuoCfg.menuAlign = vuoDefaultAlign();
			vuoCfg.loLogoAlign = null;
			vuoCfg.menuShade = null;
			vuoApplyLayout();
			vuoApplyHover();
			vuoClampAll();
			vuoStSync();
			vuoSaveCfg();
			vuoReplayIn();
		} );

	var vuoStLalign = vuoEl( 'vuo_st_lalign' );
	if ( vuoStLalign )
	{
		var lab = vuoStLalign.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lk = 0; lk < lab.length; lk++ )
		{
			lab[lk].addEventListener( 'click', function()
			{
				vuoCfg.loLogoAlign = this.getAttribute( 'data-la' );
				vuoApplyLayout();
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
			} );
		}
	}

	var vuoStMalign = vuoEl( 'vuo_st_malign' );
	if ( vuoStMalign )
	{
		var mab = vuoStMalign.querySelectorAll( '.vuo-st-segbtn' );
		for ( var mk = 0; mk < mab.length; mk++ )
		{
			mab[mk].addEventListener( 'click', function()
			{
				vuoCfg.menuAlign = this.getAttribute( 'data-al' );
				vuoApplyLayout();
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
			} );
		}
	}

	vuoEl( 'vuo_st_logohide' ).addEventListener( 'click', function()
	{
		vuoCfg.loLogoHide = !vuoCfg.loLogoHide;
		vuoApplyLayout();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.loLogoHide ? 'back' : 'accept' );
	} );

	vuoEl( 'vuo_st_logoidle' ).addEventListener( 'click', function()
	{
		if ( vuoCfg.loLogoHide ) return;
		vuoCfg.logoIdle = !vuoCfg.logoIdle;
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.logoIdle ? 'accept' : 'back' );
	} );

	vuoEl( 'vuo_st_textidle' ).addEventListener( 'click', function()
	{
		vuoCfg.textIdle = !vuoCfg.textIdle;
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.textIdle ? 'accept' : 'back' );
	} );

	function vuoLdBind( id, onFrac )
	{
		vuoDragBind( vuoEl( id ), function( f )
		{
			onFrac( f );
			vuoStSync();
			vuoLdPreviewShow();
		}, function()
		{
			vuoSaveCfg();
			vuoLdPreviewHide();
		} );
	}

	var vuoStLdBox = vuoEl( 'vuo_st_ldbox' );
	if ( vuoStLdBox )
	{
		var lbb = vuoStLdBox.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lbi = 0; lbi < lbb.length; lbi++ )
		{
			lbb[lbi].addEventListener( 'click', function()
			{
				vuoCfg.ldBox = this.getAttribute( 'data-lb' );
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
				vuoLdPreviewShow();
				vuoLdPreviewHide();
			} );
		}
	}

	vuoLdBind( 'vuo_st_ldop', function( f )
	{
		vuoCfg.ldBoxOp = Math.round( VUO_LD.o[0] + f * ( VUO_LD.o[1] - VUO_LD.o[0] ) );
	} );

	vuoLdBind( 'vuo_st_ldw', function( f )
	{
		vuoCfg.ldWidth = Math.round( VUO_LD.w[0] + f * ( VUO_LD.w[1] - VUO_LD.w[0] ) );
	} );

	vuoLdBind( 'vuo_st_ldb', function( f )
	{
		vuoCfg.ldBar = Math.round( VUO_LD.b[0] + f * ( VUO_LD.b[1] - VUO_LD.b[0] ) );
	} );

	vuoLdBind( 'vuo_st_ldt', function( f )
	{
		vuoCfg.ldText = Math.round( VUO_LD.t[0] + f * ( VUO_LD.t[1] - VUO_LD.t[0] ) );
	} );

	var vuoStLdIc = vuoEl( 'vuo_st_ldicorner' );
	if ( vuoStLdIc )
	{
		var lcb = vuoStLdIc.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lci = 0; lci < lcb.length; lci++ )
		{
			lcb[lci].addEventListener( 'click', function()
			{
				vuoCfg.ldInfoCorner = this.getAttribute( 'data-lic' );
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
				vuoLdPreviewShow();
				vuoLdPreviewHide();
			} );
		}
	}

	var vuoStLdSt = vuoEl( 'vuo_st_ldstyle' );
	if ( vuoStLdSt )
	{
		var lsb = vuoStLdSt.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lsi = 0; lsi < lsb.length; lsi++ )
		{
			lsb[lsi].addEventListener( 'click', function()
			{
				vuoCfg.ldStyle = this.getAttribute( 'data-ls' );
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
				vuoLdPreviewShow();
				vuoLdPreviewHide();
			} );
		}
	}

	var vuoStLdPos = vuoEl( 'vuo_st_ldpos' );
	if ( vuoStLdPos )
	{
		var lpb = vuoStLdPos.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lk = 0; lk < lpb.length; lk++ )
		{
			lpb[lk].addEventListener( 'click', function()
			{
				vuoCfg.ldPos = this.getAttribute( 'data-lp' );
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
				vuoLdPreviewShow();
				vuoLdPreviewHide();
			} );
		}
	}

	vuoLdBind( 'vuo_st_ldy', function( f ) { vuoCfg.ldY = Math.round( f * 100 ); } );
	vuoLdBind( 'vuo_st_ldis', function( f )
	{
		vuoCfg.ldInfoScale = Math.round( ( VUO_LD.s[0] + f * ( VUO_LD.s[1] - VUO_LD.s[0] ) ) * 100 ) / 100;
	} );

	var vuoStLdIPos = vuoEl( 'vuo_st_ldipos' );
	if ( vuoStLdIPos )
	{
		var lipb = vuoStLdIPos.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lik = 0; lik < lipb.length; lik++ )
		{
			lipb[lik].addEventListener( 'click', function()
			{
				vuoCfg.ldInfoPos = this.getAttribute( 'data-lip' );
				vuoStSync();
				vuoSaveCfg();
				vuoUiPlay( 'accept' );
				vuoLdPreviewShow();
				vuoLdPreviewHide();
			} );
		}
	}

	vuoLdBind( 'vuo_st_ldiy', function( f ) { vuoCfg.ldInfoY = Math.round( f * 100 ); } );
	vuoEl( 'vuo_st_ldbarreset' ).addEventListener( 'click', function()
	{
		vuoCfg.ldWidth = VUO_LD.w[2];
		vuoCfg.ldBar = VUO_LD.b[2];
		vuoCfg.ldStyle = 'round';
		vuoCfg.ldText = VUO_LD.t[2];
		vuoCfg.ldPos = 'right';
		vuoCfg.ldY = VUO_LD.y[2];
		vuoStSync();
		vuoSaveCfg();
		vuoLdPreviewShow();
		vuoLdPreviewHide();
	} );

	vuoEl( 'vuo_st_ldinforeset' ).addEventListener( 'click', function()
	{
		vuoCfg.ldInfoScale = VUO_LD.s[2];
		vuoCfg.ldInfoPos = 'left';
		vuoCfg.ldInfoY = VUO_LD.iy[2];
		vuoCfg.ldInfoCorner = 'round';
		vuoStSync();
		vuoSaveCfg();
		vuoLdPreviewShow();
		vuoLdPreviewHide();
	} );

	vuoEl( 'vuo_st_ldreset' ).addEventListener( 'click', function()
	{
		vuoCfg.ldBox = 'dark';
		vuoCfg.ldBoxOp = VUO_LD.o[2];
		vuoStSync();
		vuoSaveCfg();
		vuoLdPreviewShow();
		vuoLdPreviewHide();
	} );

	var vuoStLdSec = vuoEl( 'vuo_st_ldsec' );
	if ( vuoStLdSec )
	{
		vuoStLdSec.addEventListener( 'mouseenter', function()
		{
			vuoLd.hover = true;
			vuoLdPreviewShow();
		} );

		vuoStLdSec.addEventListener( 'mouseleave', function()
		{
			vuoLd.hover = false;
			vuoLdPreviewHide();
		} );
	}

	vuoEl( 'vuo_st_colreset' ).addEventListener( 'click', function()
	{
		vuoCfg.accentBlue = '17,148,240';
		vuoCfg.accentGreen = '60,200,140';
		vuoCfg.oneColor = false;
		vuoCfg.accentGreenPrev = '';
		vuoCfg.pageLine = 'off';
		vuoApplyAccent();
		vuoApplyLines();
		vuoStSync();
		vuoSaveCfg();
	} );

	vuoEl( 'vuo_st_txtreset' ).addEventListener( 'click', function()
	{
		vuoCfg.font = '';
		vuoCfg.menuFontSize = 24;
		vuoCfg.menuSpacing = 0.04;
		vuoCfg.hoverStyle = 'vuo';
		vuoCfg.hoverBar = false;
		vuoApplyFont();
		vuoApplyHover();
		vuoClampAll();
		vuoStSync();
		vuoSaveCfg();
	} );

	vuoEl( 'vuo_st_dspreset' ).addEventListener( 'click', function()
	{
		vuoCfg.uiScale = 0;
		vuoCfg.dim = 0.48;
		vuoCfg.panelOp = 0.68;
		vuoCfg.tips = true;
		vuoTipApply();
		vuoApplyScale();
		vuoApplyDim();
		vuoApplyPanelOp();
		vuoClampAll();
		vuoStSync();
		vuoSaveCfg();
	} );

	vuoEl( 'vuo_st_btnreset' ).addEventListener( 'click', function()
	{
		vuoCfg.loBtnX = 0;
		vuoCfg.loBtnY = 0;
		vuoCfg.menuAlign = vuoDefaultAlign();
		vuoCfg.textIdle = true;
		vuoClampAll();
		vuoStSync();
		vuoSaveCfg();
	} );

	vuoEl( 'vuo_st_logoreset' ).addEventListener( 'click', function()
	{
		vuoCfg.loLogoX = 0;
		vuoCfg.loLogoY = 0;
		vuoCfg.loLogoScale = 1;
		vuoCfg.loLogoHide = false;
		vuoCfg.logoIdle = true;
		vuoCfg.loLogoAlign = null;
		vuoApplyLayout();
		vuoClampAll();
		vuoStSync();
		vuoSaveCfg();
	} );

	vuoEl( 'vuo_st_navreset' ).addEventListener( 'click', function()
	{
		vuoCfg.navPbX = 0;
		vuoCfg.navPbY = 0;
		vuoCfg.navGmX = 0;
		vuoCfg.navGmY = 0;
		vuoCfg.navGtX = 0;
		vuoCfg.navGtY = 0;
		vuoCfg.navLgX = 0;
		vuoCfg.navLgY = 0;
		vuoCfg.navNwX = 0;
		vuoCfg.navNwY = 0;
		vuoCfg.navStX = 0;
		vuoCfg.navStY = 0;
		vuoCfg.navMuX = 0;
		vuoCfg.navMuY = 0;
		vuoCfg.navIconsOnly = false;
		vuoCfg.navIdle = true;
		vuoClampAll();
		vuoStSync();
		vuoSaveCfg();
	} );

	var vuoStAuthor = vuoEl( 'vuo_st_author' );
	if ( vuoStAuthor )
		vuoStAuthor.addEventListener( 'click', function() { vuoOpenURL( 'https://steamcommunity.com/id/qudeowl' ); } );
	vuoEl( 'vuo_st_gh' ).addEventListener( 'click', function()
	{
		vuoOpenURL( 'https://github.com/qudeowl/vanilla-ui-overhaul' );
	} );

	var vuoStSupport = vuoEl( 'vuo_st_support' );
	if ( vuoStSupport )
		vuoStSupport.addEventListener( 'click', function() { vuoOpenURL( 'https://buymeacoffee.com/qudeowl' ); } );
	vuoEl( 'vuo_st_updcheck' ).addEventListener( 'click', vuoUpdCheck );
	vuoEl( 'vuo_st_updstate' ).addEventListener( 'click', function()
	{
		if ( vuoUpd.state === 'new' )
		{
			vuoUiPlay( 'accept' );
			vuoOpenURL( VUO_RELEASES );
		}
	} );

	var vuoStSteam = vuoEl( 'vuo_st_steam' );
	if ( vuoStSteam )
		vuoStSteam.addEventListener( 'click', function()
		{
			vuoOpenURL( 'https://steamcommunity.com/id/qudeowl/myworkshopfiles/?appid=0&sort=score&browsefilter=myfiles&view=imagewall&p=1&numperpage=30' );
		} );

	vuoStRenderBg();
	vuoStRenderLive();
	vuoStSync();
}

function vuoLdStyle()
{
	var v = vuoCfg.ldStyle;
	return ( v === 'square' || v === 'blocks' ) ? v : 'round';
}

var VUO_LD = {
	w: [ 180, 560, 280 ], b: [ 3, 16, 7 ], t: [ 10, 22, 13 ], s: [ 0.7, 1.6, 1 ], y: [ 0, 100, 0 ], iy: [ 0, 100, 100 ], o: [ 30, 100, 80 ]
};
function vuoLdY( k, d )
{
	var v = Number( vuoCfg[k] );
	return isFinite( v ) && vuoCfg[k] !== null && vuoCfg[k] !== '' ? Math.max( 0, Math.min( 100, v ) ) : d;
}

var VUO_LD_BOX = { black: '0,0,0', dark: '25,25,25', gray: '75,75,75' };

function vuoLdBox()
{
	return VUO_LD_BOX[vuoCfg.ldBox] ? vuoCfg.ldBox : 'dark';
}

function vuoLdBoxColor()
{
	return 'rgba(' + VUO_LD_BOX[ vuoLdBox() ] + ',' + ( vuoCfg.ldBoxOp || VUO_LD.o[2] ) / 100 + ')';
}

var vuoLd = { el: null, info: null, hover: false, t: null };
function vuoLdPreviewEl()
{
	if ( vuoLd.el ) return vuoLd.el;
	var d = document.createElement( 'div' );
	d.id = 'vuo_ld_preview';
	d.innerHTML = '<div class="vuo-ldp-info"><div class="vuo-ldp-status" data-l="ld_status_sample">' + vuoT( 'ld_status_sample' ) +
		'</div><div class="vuo-ldp-track"><div class="vuo-ldp-fill"></div></div></div><div class="vuo-ldp-cancel" data-l="ld_cancel">' +
		vuoT( 'ld_cancel' ) + '</div>';
	document.body.appendChild( d );
	vuoLd.el = d;
	var n = document.createElement( 'div' );
	n.id = 'vuo_ldi_preview';
	n.innerHTML = '<div class="vuo-ldi-map"></div><div class="vuo-ldi-text">' +
		'<div class="vuo-ldi-name">Garry&#39;s Mod</div><div class="vuo-ldi-mapname">gm_construct</div><div class="vuo-ldi-gm">Sandbox</div></div>';
	document.body.appendChild( n );
	vuoLd.info = n;
	return d;
}

function vuoLdPreviewShow()
{
	if ( vuoLd.t )
	{
		clearTimeout( vuoLd.t );
		vuoLd.t = null;
	}

	var d = vuoLdPreviewEl(), n = vuoLd.info;
	d.style.setProperty( '--ld-bg', vuoLdBoxColor() );
	n.style.setProperty( '--ld-bg', vuoLdBoxColor() );
	d.style.setProperty( '--ld-w', ( vuoCfg.ldWidth || VUO_LD.w[2] ) + 'px' );
	d.style.setProperty( '--ld-bar', ( vuoCfg.ldBar || VUO_LD.b[2] ) + 'px' );
	d.style.setProperty( '--ld-text', ( vuoCfg.ldText || VUO_LD.t[2] ) + 'px' );
	d.setAttribute( 'data-pos', vuoCfg.ldPos || 'right' );
	d.setAttribute( 'data-style', vuoLdStyle() );
	var lpf = d.querySelector( '.vuo-ldp-fill' ), lpb = vuoCfg.ldBar || VUO_LD.b[2],
		lpn = Math.max( 1, Math.round( ( ( vuoCfg.ldWidth || VUO_LD.w[2] ) + 3 ) / ( lpb * 1.6 + 3 ) ) );
	if ( lpf ) lpf.style.width = vuoLdStyle() === 'blocks' ? ( Math.floor( 0.65 * lpn ) / lpn * 100 ) + '%' : '';
	d.style.setProperty( '--ld-y', 1 - vuoLdY( 'ldY', VUO_LD.y[2] ) / 100 );
	n.style.setProperty( '--ld-info', vuoCfg.ldInfoScale || VUO_LD.s[2] );
	n.style.setProperty( '--ld-iy', 1 - vuoLdY( 'ldInfoY', VUO_LD.iy[2] ) / 100 );
	n.setAttribute( 'data-pos', vuoCfg.ldInfoPos || 'left' );
	n.setAttribute( 'data-corner', vuoCfg.ldInfoCorner === 'square' ? 'square' : 'round' );
	d.classList.add( 'vuo-open' );
	n.classList.add( 'vuo-open' );
}

function vuoLdPreviewHide( now )
{
	if ( vuoLd.t )
	{
		clearTimeout( vuoLd.t );
		vuoLd.t = null;
	}

	if ( !vuoLd.el ) return;
	function off()
	{
		vuoLd.el.classList.remove( 'vuo-open' );
		vuoLd.info.classList.remove( 'vuo-open' );
	}

	if ( now )
	{
		off();
		return;
	}

	vuoLd.t = setTimeout( function()
	{
		vuoLd.t = null;
		if ( !vuoLd.hover && !vuoDrag ) off();
	}, 900 );
}

function vuoStToggle()
{
	if ( !vuoSt.panel ) return;
	vuoSt.open = !vuoSt.open;
	if ( vuoSt.open ) vuoCloseTopPanels( 'settings' );
	else
	{
		vuoLd.hover = false;
		vuoLdPreviewHide( true );
	}

	if ( vuoSt.open ) vuoPositionPanel( vuoSt.panel, vuoSt.btn );
	vuoSt.panel.classList.toggle( 'vuo-open', vuoSt.open );
	if ( vuoSt.btn )
	{
		vuoSt.btn.classList.toggle( 'vuo-btn-active', vuoSt.open );
		vuoSt.btn.style.opacity = vuoSt.open ? '1' : '0.45';
	}
}

function vuoStTab( t )
{
	var p = vuoSt.panel;
	if ( !p ) return;
	if ( t !== 'layout' )
	{
		vuoLd.hover = false;
		vuoLdPreviewHide( true );
	}

	var a = p.querySelectorAll( '.vuo-st-tab' );
	for ( var i = 0; i < a.length; i++ )
	{
		a[i].classList.toggle( 'vuo-on', a[i].getAttribute( 'data-t' ) === t );
	}

	var b = p.querySelectorAll( '.vuo-st-page' );
	for ( var j = 0; j < b.length; j++ )
	{
		b[j].classList.toggle( 'vuo-on', b[j].getAttribute( 'data-p' ) === t );
	}
}

var vuoStQ = { list: null, items: [], hl: -1 };
function vuoNorm( s )
{
	s = String( s || '' ).toLowerCase().replace( /ı/g, 'i' );
	try { s = s.normalize( 'NFD' ); } catch ( e ) {}
	return s.replace( /[̀-ͯ]/g, '' );
}

function vuoStIndex()
{
	var p = vuoSt.panel, out = [], pages = p.querySelectorAll( '.vuo-st-page' );
	for ( var i = 0; i < pages.length; i++ )
	{
		var tp = pages[i].getAttribute( 'data-p' ), te = p.querySelector( '.vuo-st-tab[data-t="' + tp + '"]' ), tn = te ? te.textContent.trim() : '';
		var cap = null, capN = '', subN = '', els = pages[i].querySelectorAll( '.vuo-st-cap,.vuo-st-subcap,.vuo-st-row,.vuo-st-updrow' );
		for ( var j = 0; j < els.length; j++ )
		{
			var el = els[j], lb = el.hasAttribute( 'data-l' ) ? el : el.querySelector( el.classList.contains( 'vuo-st-updrow' ) ? '.vuo-st-link[data-l]' : '[data-l]' );
			if ( !lb ) continue;
			var txt = lb.textContent.trim();
			if ( !txt ) continue;
			if ( el.classList.contains( 'vuo-st-cap' ) )
			{
				cap = el;
				capN = txt;
				subN = '';
				out.push( { el: el, cap: el, tab: tp, label: txt, path: [ tn ], opts: [] } );
				continue;
			}

			if ( el.classList.contains( 'vuo-st-subcap' ) )
			{
				subN = txt;
				out.push( { el: el, cap: cap, tab: tp, label: txt, path: [ tn, capN ], opts: [] } );
				continue;
			}

			var opts = [], ob = el.querySelectorAll( '.vuo-st-segbtn,option' );
			for ( var k = 0; k < ob.length; k++ )
			{
				var ot = ob[k].textContent.trim();
				if ( ot ) opts.push( ot );
			}

			out.push( { el: el, cap: cap, tab: tp, label: txt, path: subN ? [ tn, capN, subN ] : [ tn, capN ], opts: opts } );
		}
	}

	return out;
}

function vuoStScore( h, q )
{
	h = vuoNorm( h );
	var i = h ? h.indexOf( q ) : -1;
	if ( i < 0 ) return 0;
	return i === 0 ? 3 : ( /[\s\-\/(]/.test( h.charAt( i - 1 ) ) ? 2 : 1 );
}

function vuoStMark( el, text, q )
{
	var map = [], n = '';
	for ( var i = 0; i < text.length; i++ )
	{
		var c = vuoNorm( text.charAt( i ) );
		for ( var k = 0; k < c.length; k++ )
		{
			n += c.charAt( k );
			map.push( i );
		}
	}

	var at = q ? n.indexOf( q ) : -1;
	if ( at < 0 )
	{
		el.appendChild( document.createTextNode( text ) );
		return;
	}

	var s = map[at], e = map[ at + q.length - 1 ] + 1, b = document.createElement( 'b' );
	b.textContent = text.slice( s, e );
	el.appendChild( document.createTextNode( text.slice( 0, s ) ) );
	el.appendChild( b );
	el.appendChild( document.createTextNode( text.slice( e ) ) );
}

function vuoStSearchHide()
{
	if ( vuoStQ.list ) vuoStQ.list.classList.remove( 'vuo-open' );
	vuoStQ.hl = -1;
}

function vuoStSearchHl( h, still )
{
	var L = vuoStQ.list, its = L ? L.querySelectorAll( '.vuo-st-sit' ) : [];
	if ( !its.length ) return;
	h = ( h + its.length ) % its.length;
	vuoStQ.hl = h;
	for ( var i = 0; i < its.length; i++ ) its[i].classList.toggle( 'vuo-hl', i === h );
	var el = its[h];
	if ( still ) return;
	if ( el.offsetTop < L.scrollTop ) L.scrollTop = el.offsetTop - 4;
	else if ( el.offsetTop + el.offsetHeight > L.scrollTop + L.clientHeight )
		L.scrollTop = el.offsetTop + el.offsetHeight - L.clientHeight + 4;
}

function vuoStSearch()
{
	var inp = vuoEl( 'vuo_st_search' ), L = vuoStQ.list;
	if ( !inp || !L || !vuoSt.panel ) return;
	var q = vuoNorm( inp.value ).replace( /^\s+|\s+$/g, '' );
	if ( !q )
	{
		vuoStSearchHide();
		return;
	}

	var idx = vuoStIndex(), res = [];
	for ( var i = 0; i < idx.length; i++ )
	{
		var it = idx[i], s = vuoStScore( it.label, q ) * 10, opt = '';
		if ( !s )
		{
			for ( var k = 0; k < it.opts.length; k++ )
			{
				var os = vuoStScore( it.opts[k], q );
				if ( os > s )
				{
					s = os;
					opt = it.opts[k];
				}
			}
		}

		if ( s ) res.push( { it: it, s: s, opt: opt, n: i } );
	}

	res.sort( function( a, b ) { return ( b.s - a.s ) || ( a.n - b.n ); } );
	vuoStQ.items = res.slice( 0, 40 );
	L.innerHTML = '';
	if ( !vuoStQ.items.length )
	{
		var none = document.createElement( 'div' );
		none.className = 'vuo-st-snone';
		none.textContent = vuoT( 'st_noresult' );
		L.appendChild( none );
	}

	for ( var j = 0; j < vuoStQ.items.length; j++ )
	{
		var r = vuoStQ.items[j], d = document.createElement( 'div' ), a = document.createElement( 'div' ), pa = document.createElement( 'div' );
		d.className = 'vuo-st-sit';
		d.setAttribute( 'data-i', j );
		a.className = 'vuo-st-sit-l';
		vuoStMark( a, r.it.label, q );
		if ( r.opt )
		{
			var o = document.createElement( 'span' );
			o.className = 'vuo-st-sit-o';
			vuoStMark( o, ' - ' + r.opt, q );
			a.appendChild( o );
		}

		pa.className = 'vuo-st-sit-p';
		pa.textContent = r.it.path.filter( function( x ) { return !!x; } ).join( ' › ' );
		d.appendChild( a );
		d.appendChild( pa );
		L.appendChild( d );
	}

	var hd = vuoSt.panel.querySelector( '.vuo-st-head' );
	L.style.top = ( hd ? hd.offsetTop + hd.offsetHeight + 4 : 48 ) + 'px';
	L.scrollTop = 0;
	L.classList.add( 'vuo-open' );
	vuoStSearchHl( 0 );
}

function vuoStGo( i )
{
	var r = vuoStQ.items[i];
	if ( !r || !vuoSt.panel ) return;
	var it = r.it, el = it.el, inp = vuoEl( 'vuo_st_search' );
	vuoStSearchHide();
	if ( inp ) inp.blur();
	vuoStTab( it.tab );
	if ( it.cap )
	{
		var ck = vuoCapKey( it.cap ), fl = vuoFoldList().slice(), x = fl.indexOf( ck );
		if ( x >= 0 )
		{
			fl.splice( x, 1 );
			vuoCfg.stFold = fl;
			vuoFoldApply();
			vuoSaveCfg();
		}
	}

	var body = vuoSt.panel.querySelector( '.vuo-st-body' );
	if ( body )
	{
		var br = body.getBoundingClientRect(), er = el.getBoundingClientRect(), k = ( body.clientHeight ? br.height / body.clientHeight : 1 ) || 1;
		body.scrollTop += ( er.top - br.top - ( br.height - er.height ) / 2 ) / k;
	}

	el.classList.remove( 'vuo-st-flash' );
	void el.offsetWidth;
	el.classList.add( 'vuo-st-flash' );
	clearTimeout( el._vuoFl );
	el._vuoFl = setTimeout( function() { el.classList.remove( 'vuo-st-flash' ); }, 1600 );
	vuoUiPlay( 'accept' );
}

function vuoStSearchBind( p )
{
	var inp = vuoEl( 'vuo_st_search' );
	if ( !inp || vuoStQ.list ) return;
	var L = document.createElement( 'div' );
	L.id = 'vuo_st_sres';
	L.className = 'vuo-st-sres';
	p.appendChild( L );
	vuoStQ.list = L;
	inp.placeholder = vuoT( 'st_search' );
	inp.addEventListener( 'input', vuoStSearch );
	inp.addEventListener( 'focus', function()
	{
		if ( this.value ) vuoStSearch();
	} );

	inp.addEventListener( 'blur', vuoStSearchHide );
	inp.addEventListener( 'keydown', function( e )
	{
		var k = e.key || '';
		if ( k === 'ArrowDown' || k === 'ArrowUp' )
		{
			e.preventDefault();
			if ( L.classList.contains( 'vuo-open' ) ) vuoStSearchHl( vuoStQ.hl + ( k === 'ArrowDown' ? 1 : -1 ) );
			else vuoStSearch();
		}
		else if ( k === 'Enter' || e.keyCode === 13 )
		{
			e.preventDefault();
			if ( vuoStQ.hl >= 0 && L.classList.contains( 'vuo-open' ) ) vuoStGo( vuoStQ.hl );
		}
	} );

	L.addEventListener( 'mousedown', function( e ) { e.preventDefault(); } );
	L.addEventListener( 'mouseover', function( e )
	{
		var t = e.target.closest( '.vuo-st-sit' );
		if ( t && +t.getAttribute( 'data-i' ) !== vuoStQ.hl ) vuoStSearchHl( +t.getAttribute( 'data-i' ), true );
	} );

	L.addEventListener( 'click', function( e )
	{
		var t = e.target.closest( '.vuo-st-sit' );
		if ( t ) vuoStGo( +t.getAttribute( 'data-i' ) );
	} );
}

function vuoTextW( el )
{
	var r = document.createRange();
	r.selectNodeContents( el );
	return r.getBoundingClientRect().width;
}

function vuoStFitSegs()
{
	if ( !vuoSt.panel ) return;
	var segs = vuoSt.panel.querySelectorAll( '.vuo-st-row > .vuo-st-seg' );
	for ( var i = 0; i < segs.length; i++ )
	{
		var seg = segs[i], row = seg.parentNode;
		if ( !row.offsetParent || !row.clientWidth ) continue;
		var rw = row.getBoundingClientRect().width;
		if ( !rw ) continue;
		var k = rw / row.clientWidth, lab = row.firstElementChild, b = seg.children, tw = 0;
		for ( var j = 0; j < b.length; j++ ) tw += vuoTextW( b[j] );
		var lw = ( lab && lab !== seg ) ? vuoTextW( lab ) + 12 * k : 0, room = rw - 2 * k - 1;
		var mode = ( lw + tw + b.length * 16 * k <= room ) ? 0 : ( ( lw + tw + b.length * 10 * k <= room ) ? 1 : 2 );
		row.classList.toggle( 'vuo-st-segtight', mode === 1 );
		row.classList.toggle( 'vuo-st-segstack', mode === 2 );
	}
}

var VUO_PRESETS = [ [ '1194f0', '3cc88c' ], [ '2387ed', '23c8e6' ], [ 'e23b3b', 'ff7a45' ], [ '9b5cff', '45c8ff' ], [ 'ffae34', 'ff5a45' ],
	[ '22c08a', '8ad4ff' ], [ 'ff5c8a', 'ffae34' ], [ '8aa0c0', 'c0ccdd' ] ];
function vuoHexToRgb( h, short )
{
	var m = String( h || '' ).replace( /\s/g, '' ).replace( /^#/, '' );
	if ( short && /^[0-9a-f]{3}$/i.test( m ) ) m = m.replace( /(.)/g, '$1$1' );
	if ( !/^[0-9a-f]{6}$/i.test( m ) ) return null;
	return parseInt( m.substr( 0, 2 ), 16 ) + ',' + parseInt( m.substr( 2, 2 ), 16 ) + ',' + parseInt( m.substr( 4, 2 ), 16 );
}

function vuoRgbToHex( s )
{
	var a = String( s || '' ).split( ',' ), o = '#';
	for ( var i = 0; i < 3; i++ )
	{
		var v = Math.max( 0, Math.min( 255, Math.round( +a[i] || 0 ) ) ).toString( 16 );
		o += ( v.length < 2 ? '0' : '' ) + v;
	}

	return o.toUpperCase();
}

function vuoSetAccent( slot, rgb )
{
	if ( slot === 'blue' )
	{
		vuoCfg.accentBlue = rgb;
		if ( vuoCfg.oneColor ) vuoCfg.accentGreen = rgb;
	}
	else if ( !vuoCfg.oneColor ) vuoCfg.accentGreen = rgb;

	vuoApplyAccent();
}

function vuoHueBind( barId, knobId, slot )
{
	var bar = vuoEl( barId ), kn = vuoEl( knobId );
	if ( !bar || !kn ) return;
	vuoDragBind( bar, function( f )
	{
		vuoSetAccent( slot, vuoHslToRgb( f * 360 ) );
		vuoStRenderAccents();
		kn.style.left = ( f * 100 ) + '%';
	}, vuoSaveCfg );
}

function vuoHexBind( id, slot )
{
	var inp = vuoEl( id );
	if ( !inp ) return;
	inp.addEventListener( 'input', function()
	{
		var rgb = vuoHexToRgb( this.value );
		if ( rgb )
		{
			vuoSetAccent( slot, rgb );
			vuoStRenderAccents();
		}
	} );

	inp.addEventListener( 'change', function()
	{
		var rgb = vuoHexToRgb( this.value, true );
		if ( rgb ) vuoSetAccent( slot, rgb );
		vuoStRenderAccents();
		vuoSaveCfg();
	} );

	inp.addEventListener( 'blur', function() { vuoStRenderAccents(); } );
	inp.addEventListener( 'keydown', function( e )
	{
		if ( e.key === 'Enter' || e.keyCode === 13 ) this.blur();
	} );
}

function vuoStBuildPresets()
{
	var w = vuoEl( 'vuo_st_presets' );
	if ( !w ) return;
	var h = '';
	for ( var i = 0; i < VUO_PRESETS.length; i++ )
		h += '<span class="vuo-st-preset" data-i="' + i + '" style="background:linear-gradient(135deg,#' + VUO_PRESETS[i][0] + ' 50%,#' +
			VUO_PRESETS[i][1] + ' 50%)"></span>';
	w.innerHTML = h;
	w.addEventListener( 'click', function( e )
	{
		var c = e.target.closest( '.vuo-st-preset' );
		if ( !c ) return;
		var p = VUO_PRESETS[ +c.getAttribute( 'data-i' ) ];
		if ( !p || vuoCfg.oneColor ) return;
		vuoCfg.accentBlue = vuoHexToRgb( p[0] );
		vuoCfg.accentGreen = vuoHexToRgb( p[1] );
		vuoApplyAccent();
		vuoStSync();
		vuoSaveCfg();
		vuoUiPlay( 'accept' );
	} );
}

function vuoStRenderAccents()
{
	var one = !!vuoCfg.oneColor, b = vuoCfg.accentBlue || '17,148,240', g = ( one ? vuoCfg.accentGreenPrev : vuoCfg.accentGreen ) || '60,200,140';
	var pairs = [ [ 'vuo_st_hue_b_k', 'vuo_st_hex_b', 'vuo_st_hex_b_dot', b ], [ 'vuo_st_hue_g_k', 'vuo_st_hex_g', 'vuo_st_hex_g_dot', g ] ];
	for ( var i = 0; i < pairs.length; i++ )
	{
		var k = vuoEl( pairs[i][0] );
		if ( k )
		{
			k.style.left = ( vuoRgbToHue( pairs[i][3] ) / 360 * 100 ) + '%';
			k.style.background = 'rgb(' + pairs[i][3] + ')';
		}

		var inp = vuoEl( pairs[i][1] );
		if ( inp && document.activeElement !== inp )
		{
			var hx = vuoRgbToHex( pairs[i][3] );
			if ( inp.value !== hx ) inp.value = hx;
		}

		var dot = vuoEl( pairs[i][2] );
		if ( dot ) dot.style.background = 'rgb(' + pairs[i][3] + ')';
	}

	var bh = vuoRgbToHex( b ), gh = vuoRgbToHex( g ), ch = document.querySelectorAll( '.vuo-st-preset' );
	for ( var j = 0; j < ch.length; j++ )
	{
		var p = VUO_PRESETS[j];
		ch[j].classList.toggle( 'vuo-sel', !!p && bh === '#' + p[0].toUpperCase() && gh === '#' + p[1].toUpperCase() );
	}

	var pw = vuoEl( 'vuo_st_presets' );
	if ( pw ) pw.classList.toggle( 'vuo-st-off', one );
	var oc = vuoEl( 'vuo_st_onecolor' );
	if ( oc ) oc.classList.toggle( 'vuo-on', one );
	var r2 = vuoEl( 'vuo_st_acc2row' );
	if ( r2 ) r2.classList.toggle( 'vuo-st-off', one );
	var h2 = vuoEl( 'vuo_st_hue_g' );
	if ( h2 ) h2.classList.toggle( 'vuo-st-off', one );
}

function vuoStRenderScale()
{
	var sel = vuoEl( 'vuo_st_uiscale' );
	if ( !sel ) return;
	var auto = vuoAutoScale(), key = vuoNavLang() + '|' + auto;
	if ( sel._vuoKey !== key )
	{
		var h = '';
		for ( var i = 0; i < VUO_SCALES.length; i++ )
		{
			var v = VUO_SCALES[i];
			h += '<option value="' + v + '">' +
				( v === 0 ? vuoT( 'scale_auto' ) + ' (' + Math.round( auto * 100 ) + '%)' : Math.round( v * 100 ) + '%' ) + '</option>';
		}

		sel.innerHTML = h;
		sel._vuoKey = key;
	}

	var cur = +vuoCfg.uiScale || 0, best = 0, bd = 1e9;
	for ( var j = 0; j < VUO_SCALES.length; j++ )
	{
		var d = Math.abs( VUO_SCALES[j] - cur );
		if ( d < bd )
		{
			bd = d;
			best = VUO_SCALES[j];
		}
	}

	sel.value = String( best );
}

var VUO_TIP_END = '</div></div>';
function vuoTipShut( k )
{
	return Array.isArray( vuoCfg.tipShut ) && vuoCfg.tipShut.indexOf( k ) >= 0;
}

function vuoTipOpen( k )
{
	return '<div class="vuo-st-tip' + ( vuoTipShut( k ) ? ' vuo-shut' : '' ) + '" data-tip="' + k +
		'"><div class="vuo-st-tiphead"><span data-l="tip">' + vuoT( 'tip' ) + '</span>' +
		'<svg class="vuo-st-tipchev" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.2 3.8L5 6.6l2.8-2.8"/></svg></div><div class="vuo-st-tipbody">';
}

function vuoTipClick( e )
{
	var th = e.target.closest( '.vuo-st-tiphead' );
	if ( !th ) return;
	var k = th.parentNode.getAttribute( 'data-tip' );
	if ( !k ) return;
	var a = Array.isArray( vuoCfg.tipShut ) ? vuoCfg.tipShut.slice() : [], i = a.indexOf( k );
	if ( i >= 0 ) a.splice( i, 1 );
	else a.push( k );
	vuoCfg.tipShut = a;
	vuoTipApply();
	vuoSaveCfg();
	vuoUiPlay( i >= 0 ? 'accept' : 'back' );
}

function vuoTipApply()
{
	document.body.classList.toggle( 'vuo-notips', vuoCfg.tips === false );
	var t = document.querySelectorAll( '.vuo-st-tip' );
	for ( var i = 0; i < t.length; i++ )
		t[i].classList.toggle( 'vuo-shut', vuoTipShut( t[i].getAttribute( 'data-tip' ) ) );
}

var VUO_FOLD_DEF = [ 'main_menu_text', 'logo', 'navbar', 'loading_screen' ];
function vuoFoldList()
{
	return Array.isArray( vuoCfg.stFold ) ? vuoCfg.stFold : VUO_FOLD_DEF;
}

function vuoCapKey( c )
{
	var s = c.hasAttribute( 'data-l' ) ? c : c.querySelector( '[data-l]' );
	return s ? s.getAttribute( 'data-l' ) : '';
}

function vuoFoldApply()
{
	if ( !vuoSt.panel ) return;
	var caps = vuoSt.panel.querySelectorAll( '.vuo-st-cap' ), fl = vuoFoldList();
	for ( var i = 0; i < caps.length; i++ )
	{
		var c = caps[i], k = vuoCapKey( c );
		if ( !k ) continue;
		var shut = fl.indexOf( k ) >= 0;
		c.classList.add( 'vuo-st-foldable' );
		c.classList.toggle( 'vuo-st-shut', shut );
		var cnt = 0;
		for ( var n = c.nextElementSibling; n && !n.classList.contains( 'vuo-st-cap' ) && !n.querySelector( '.vuo-st-cap' );
			n = n.nextElementSibling )
		{
			n.classList.toggle( 'vuo-st-folded', shut );
			cnt += n.classList.contains( 'vuo-st-row' ) ? 1 : n.querySelectorAll( '.vuo-st-row, .vuo-st-folder' ).length;
		}

		var lbl = c.hasAttribute( 'data-l' ) ? c : c.querySelector( '[data-l]' );
		if ( lbl )
		{
			var want = ( shut && cnt ) ? String( cnt ) : '';
			if ( ( lbl.getAttribute( 'data-n' ) || '' ) !== want )
			{
				if ( want ) lbl.setAttribute( 'data-n', want );
				else lbl.removeAttribute( 'data-n' );
			}
		}
	}
}

function vuoStSync()
{
	if ( !vuoSt.panel ) return;
	vuoFoldApply();
	vuoTipApply();
	vuoStRenderScale();
	var df = vuoEl( 'vuo_st_dimfill' );
	if ( df ) df.style.width = ( ( vuoCfg.dim / 0.85 ) * 100 ) + '%';
	var pf = vuoEl( 'vuo_st_panelopfill' );
	if ( pf ) pf.style.width = ( ( ( vuoPanelOp() - 0.3 ) / 0.65 ) * 100 ) + '%';
	vuoStRenderAccents();
	var m = vuoEl( 'vuo_st_music' );
	if ( m ) m.classList.toggle( 'vuo-on', !!vuoCfg.music );
	var sj = vuoEl( 'vuo_st_stopjoin' );
	if ( sj ) sj.classList.toggle( 'vuo-on', !!vuoCfg.music && !!vuoCfg.stopOnJoin );
	var nt = vuoEl( 'vuo_st_nptoast' );
	if ( nt ) nt.classList.toggle( 'vuo-on', !!vuoCfg.music && vuoCfg.npToast !== false );
	var tg = vuoEl( 'vuo_st_tips' );
	if ( tg ) tg.classList.toggle( 'vuo-on', vuoCfg.tips !== false );
	var sjr = vuoEl( 'vuo_st_stopjoinrow' );
	if ( sjr ) sjr.classList.toggle( 'vuo-st-off', !vuoCfg.music );
	var ntr = vuoEl( 'vuo_st_nptoastrow' );
	if ( ntr ) ntr.classList.toggle( 'vuo-st-off', !vuoCfg.music );
	var sd = vuoEl( 'vuo_st_sounds' );
	if ( sd ) sd.classList.toggle( 'vuo-on', !!vuoCfg.customSounds );
	vuoStRenderFonts();
	var hl2 = vuoEl( 'vuo_st_titleline' );
	if ( hl2 )
	{
		var hlv = ( vuoCfg.pageLine === 'accent' || vuoCfg.pageLine === 'gray' ) ? vuoCfg.pageLine : 'off';
		var hlseg = hl2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var hlj = 0; hlj < hlseg.length; hlj++ )
		{
			hlseg[hlj].classList.toggle( 'vuo-sel', hlseg[hlj].getAttribute( 'data-tl' ) === hlv );
		}
	}

	var hv = vuoCfg.hoverStyle === 'vanilla' ? 'vanilla' : 'vuo';
	var hs = vuoEl( 'vuo_st_hover' );
	if ( hs )
	{
		var hsb = hs.querySelectorAll( '.vuo-st-segbtn' );
		for ( var hi = 0; hi < hsb.length; hi++ )
		{
			hsb[hi].classList.toggle( 'vuo-sel', hsb[hi].getAttribute( 'data-hv' ) === hv );
		}
	}

	var hbLock = ( hv === 'vanilla' || vuoCfg.menuLayout === 'modern' );
	var hb = vuoEl( 'vuo_st_hoverbar' );
	if ( hb ) hb.classList.toggle( 'vuo-on', !hbLock && !!vuoCfg.hoverBar );
	var hbr = vuoEl( 'vuo_st_hoverbarrow' );
	if ( hbr ) hbr.classList.toggle( 'vuo-st-off', hbLock );
	var ap = vuoEl( 'vuo_st_autoplay' );
	if ( ap ) ap.classList.toggle( 'vuo-on', !!vuoCfg.music && !!vuoCfg.autoplay );
	var apr = vuoEl( 'vuo_st_autoplayrow' );
	if ( apr ) apr.classList.toggle( 'vuo-st-off', !vuoCfg.music );
	var ea = vuoAnimEff(), lv = !!vuoCfg.liveBg, nOn = ( vuoCfg.bgOn || [] ).length, hasBg = nOn > 0, vid = ( vuoCfg.bgOn || [] ).some( vuoIsVideo );
	var ba = vuoEl( 'vuo_st_bganim' );
	if ( ba )
	{
		var bb = ba.querySelectorAll( '.vuo-st-segbtn' );
		for ( var i = 0; i < bb.length; i++ )
		{
			bb[i].classList.toggle( 'vuo-sel', bb[i].getAttribute( 'data-an' ) === ( vid ? 'none' : ea ) );
		}
	}

	var bar = vuoEl( 'vuo_st_bganimrow' );
	if ( bar ) bar.classList.toggle( 'vuo-st-off', lv || !hasBg || vid );
	var bsr = vuoEl( 'vuo_st_bgswaprow' );
	if ( bsr ) bsr.classList.toggle( 'vuo-st-off', lv || nOn < 2 );
	var bfr = vuoEl( 'vuo_st_bgfaderow' );
	if ( bfr ) bfr.classList.toggle( 'vuo-st-off', lv || nOn < 2 );
	var bgl = vuoEl( 'vuo_st_bglist' );
	if ( bgl ) bgl.classList.toggle( 'vuo-st-off', lv );
	var f;
	f = vuoEl( 'vuo_st_bgswapfill' );
	if ( f ) f.style.width = ( ( ( vuoCfg.bgSwap || 30 ) - 5 ) / 115 * 100 ) + '%';
	f = vuoEl( 'vuo_st_bgblurfill' );
	if ( f ) f.style.width = ( ( vuoCfg.bgBlur || 0 ) * 100 ) + '%';
	var bo = vuoEl( 'vuo_st_bgbluron' );
	if ( bo ) bo.classList.toggle( 'vuo-on', !!vuoCfg.bgBlurOn && hasBg && !vid );
	var bor = vuoEl( 'vuo_st_bgbluronrow' );
	if ( bor ) bor.classList.toggle( 'vuo-st-off', !hasBg || lv || vid );
	var brw = vuoEl( 'vuo_st_bgblurrow' );
	if ( brw ) brw.classList.toggle( 'vuo-st-off', !hasBg || !vuoCfg.bgBlurOn || lv || vid );
	var bnt = vuoEl( 'vuo_st_fxnote' );
	if ( bnt ) bnt.style.display = ( !hasBg && !lv ) ? 'block' : 'none';
	var vnt = vuoEl( 'vuo_st_vidnote' );
	if ( vnt ) vnt.style.display = vid ? 'block' : 'none';
	var bgh = vuoEl( 'vuo_st_bghint' );
	if ( bgh ) bgh.style.display = vid ? 'none' : '';
	var cf = vuoEl( 'vuo_st_bgfade' );
	if ( cf ) cf.classList.toggle( 'vuo-on', vuoCfg.bgFade !== false && !lv && nOn >= 2 );
	var lbt = vuoEl( 'vuo_st_livebg' );
	if ( lbt )
	{
		lbt.classList.toggle( 'vuo-on', !!vuoCfg.liveBg && !vid );
		var lbr = lbt.closest( '.vuo-st-row' );
		if ( lbr ) lbr.classList.toggle( 'vuo-st-off', vid );
	}

	var lmr = vuoEl( 'vuo_st_livemaprow' );
	if ( lmr ) lmr.classList.toggle( 'vuo-st-off', !vuoCfg.liveBg || vid );
	var lms = vuoEl( 'vuo_st_livemap' );
	if ( lms && lms.value !== ( vuoCfg.liveBgMap || 'random' ) ) lms.value = vuoCfg.liveBgMap || 'random';
	f = vuoEl( 'vuo_st_fsizefill' );
	if ( f ) f.style.width = ( ( ( vuoCfg.menuFontSize || 24 ) - 16 ) / 24 * 100 ) + '%';
	f = vuoEl( 'vuo_st_fspacefill' );
	if ( f ) f.style.width = ( ( ( vuoCfg.menuSpacing == null ? 0.04 : vuoCfg.menuSpacing ) / 0.2 ) * 100 ) + '%';
	f = vuoEl( 'vuo_st_btnxfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100, ( ( vuoCfg.loBtnX || 0 ) / vuoNavRange( 'x' ) + 1 ) / 2 * 100 ) ) + '%';
	f = vuoEl( 'vuo_st_btnyfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100, ( ( vuoCfg.loBtnY || 0 ) / vuoNavRange( 'y' ) + 1 ) / 2 * 100 ) ) + '%';
	f = vuoEl( 'vuo_st_logoxfill' );
	if ( f ) f.style.width = ( ( ( vuoCfg.loLogoX || 0 ) / 1000 + 1 ) / 2 * 100 ) + '%';
	f = vuoEl( 'vuo_st_logoyfill' );
	if ( f ) f.style.width = ( ( ( vuoCfg.loLogoY || 0 ) / 1000 + 1 ) / 2 * 100 ) + '%';
	f = vuoEl( 'vuo_st_logosfill' );
	if ( f ) f.style.width = ( ( ( vuoCfg.loLogoScale || 1 ) - 0.3 ) / 2.7 * 100 ) + '%';
	var nk = vuoNavKeys();
	f = vuoEl( 'vuo_st_navxfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100, ( ( vuoCfg[ nk[0] ] || 0 ) / vuoNavRange( 'x' ) + 1 ) / 2 * 100 ) ) + '%';
	f = vuoEl( 'vuo_st_navyfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100, ( ( vuoCfg[ nk[1] ] || 0 ) / vuoNavRange( 'y' ) + 1 ) / 2 * 100 ) ) + '%';
	var nt = vuoEl( 'vuo_st_navtarget' );
	if ( nt ) nt.value = vuoSt.navTarget || 'problems';
	var ni = vuoEl( 'vuo_st_navicons' );
	if ( ni ) ni.classList.toggle( 'vuo-on', !!vuoCfg.navIconsOnly );
	var nid = vuoEl( 'vuo_st_navidle' );
	if ( nid ) nid.classList.toggle( 'vuo-on', !!vuoCfg.navIdle );
	var msh = vuoEl( 'vuo_st_menushade' );
	if ( msh ) msh.classList.toggle( 'vuo-on', vuoShadeOn() );
	var shf = vuoEl( 'vuo_st_shadefill' );
	if ( shf ) shf.style.width = ( Math.max( 0, Math.min( 1.5, vuoShadeStr() ) ) / 1.5 * 100 ) + '%';
	var shr = vuoEl( 'vuo_st_shaderow' );
	if ( shr ) shr.classList.toggle( 'vuo-st-off', !vuoShadeOn() );
	var lh = vuoEl( 'vuo_st_logohide' );
	if ( lh ) lh.classList.toggle( 'vuo-on', !vuoCfg.loLogoHide );
	var la2 = vuoEl( 'vuo_st_lalign' );
	if ( la2 )
	{
		var laeff = vuoCfg.loLogoAlign || vuoDefaultAlign(), laseg = la2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var ls = 0; ls < laseg.length; ls++ )
		{
			laseg[ls].classList.toggle( 'vuo-sel', laseg[ls].getAttribute( 'data-la' ) === laeff );
		}
	}

	var lalr = vuoEl( 'vuo_st_lalignrow' );
	if ( lalr ) lalr.classList.toggle( 'vuo-st-off', !!vuoCfg.loLogoHide || vuoCfg.menuLayout === 'gmod10' );
	var lid = vuoEl( 'vuo_st_logoidle' );
	if ( lid ) lid.classList.toggle( 'vuo-on', !vuoCfg.loLogoHide && !!vuoCfg.logoIdle );
	var lidr = vuoEl( 'vuo_st_logoidlerow' );
	if ( lidr ) lidr.classList.toggle( 'vuo-st-off', !!vuoCfg.loLogoHide );
	var tid = vuoEl( 'vuo_st_textidle' );
	if ( tid ) tid.classList.toggle( 'vuo-on', !!vuoCfg.textIdle );
	var pr2 = vuoEl( 'vuo_st_preset' );
	if ( pr2 && pr2.value !== ( vuoCfg.menuLayout || 'centered' ) ) pr2.value = vuoCfg.menuLayout || 'centered';
	var ma2 = vuoEl( 'vuo_st_malign' );
	if ( ma2 )
	{
		var maseg = ma2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var ms = 0; ms < maseg.length; ms++ )
		{
			maseg[ms].classList.toggle( 'vuo-sel', maseg[ms].getAttribute( 'data-al' ) === ( vuoCfg.menuAlign || 'center' ) );
		}
	}

	var lb2 = vuoEl( 'vuo_st_ldbox' );
	if ( lb2 )
	{
		var lbseg = lb2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lbj = 0; lbj < lbseg.length; lbj++ )
		{
			lbseg[lbj].classList.toggle( 'vuo-sel', lbseg[lbj].getAttribute( 'data-lb' ) === vuoLdBox() );
		}
	}

	f = vuoEl( 'vuo_st_ldopfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100,
			( ( vuoCfg.ldBoxOp || VUO_LD.o[2] ) - VUO_LD.o[0] ) / ( VUO_LD.o[1] - VUO_LD.o[0] ) * 100 ) ) + '%';
	f = vuoEl( 'vuo_st_ldwfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100, ( ( vuoCfg.ldWidth || VUO_LD.w[2] ) - VUO_LD.w[0] ) / ( VUO_LD.w[1] - VUO_LD.w[0] ) * 100 ) ) +
			'%';
	f = vuoEl( 'vuo_st_ldbfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100, ( ( vuoCfg.ldBar || VUO_LD.b[2] ) - VUO_LD.b[0] ) / ( VUO_LD.b[1] - VUO_LD.b[0] ) * 100 ) ) + '%';
	f = vuoEl( 'vuo_st_ldtfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100, ( ( vuoCfg.ldText || VUO_LD.t[2] ) - VUO_LD.t[0] ) / ( VUO_LD.t[1] - VUO_LD.t[0] ) * 100 ) ) +
			'%';
	var lc2 = vuoEl( 'vuo_st_ldicorner' );
	if ( lc2 )
	{
		var lcseg = lc2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lcj = 0; lcj < lcseg.length; lcj++ )
		{
			lcseg[lcj].classList.toggle( 'vuo-sel',
				lcseg[lcj].getAttribute( 'data-lic' ) === ( vuoCfg.ldInfoCorner === 'square' ? 'square' : 'round' ) );
		}
	}

	var ls2 = vuoEl( 'vuo_st_ldstyle' );
	if ( ls2 )
	{
		var lsseg = ls2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lsj = 0; lsj < lsseg.length; lsj++ )
		{
			lsseg[lsj].classList.toggle( 'vuo-sel', lsseg[lsj].getAttribute( 'data-ls' ) === vuoLdStyle() );
		}
	}

	var lp2 = vuoEl( 'vuo_st_ldpos' );
	if ( lp2 )
	{
		var lpseg = lp2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lps = 0; lps < lpseg.length; lps++ )
		{
			lpseg[lps].classList.toggle( 'vuo-sel', lpseg[lps].getAttribute( 'data-lp' ) === ( vuoCfg.ldPos || 'right' ) );
		}
	}

	f = vuoEl( 'vuo_st_ldyfill' );
	if ( f ) f.style.width = vuoLdY( 'ldY', VUO_LD.y[2] ) + '%';
	f = vuoEl( 'vuo_st_ldisfill' );
	if ( f )
		f.style.width = Math.max( 0, Math.min( 100,
			( ( vuoCfg.ldInfoScale || VUO_LD.s[2] ) - VUO_LD.s[0] ) / ( VUO_LD.s[1] - VUO_LD.s[0] ) * 100 ) ) + '%';
	var lip2 = vuoEl( 'vuo_st_ldipos' );
	if ( lip2 )
	{
		var lipseg = lip2.querySelectorAll( '.vuo-st-segbtn' );
		for ( var lis = 0; lis < lipseg.length; lis++ )
		{
			lipseg[lis].classList.toggle( 'vuo-sel', lipseg[lis].getAttribute( 'data-lip' ) === ( vuoCfg.ldInfoPos || 'left' ) );
		}
	}

	f = vuoEl( 'vuo_st_ldiyfill' );
	if ( f ) f.style.width = vuoLdY( 'ldInfoY', VUO_LD.iy[2] ) + '%';
}

function vuoBgIsOn( url )
{
	return ( vuoCfg.bgOn || [] ).indexOf( url ) >= 0;
}

function vuoBgLocked( url )
{
	var on = vuoCfg.bgOn || [];
	if ( !url || !on.length || on.indexOf( url ) >= 0 ) return false;
	return on.some( vuoIsVideo ) || vuoIsVideo( url );
}

function vuoBgToggle( url )
{
	var snd = 'back';
	if ( !url )
	{
		vuoCfg.bgOn = [];
	}
	else
	{
		if ( vuoBgLocked( url ) || vuoCfg.liveBg ) return;
		var i = ( vuoCfg.bgOn || [] ).indexOf( url );
		if ( i >= 0 )
		{
			vuoCfg.bgOn.splice( i, 1 );
		}
		else
		{
			vuoCfg.bgOn.push( url );
			snd = 'accept';
		}
	}

	vuoUiPlay( snd );
	vuoApplyBg();
	vuoStRenderBg();
	vuoStSync();
	vuoSaveCfg();
}

var vuoVidThumbs = {}, vuoVidThumbQ = [], vuoVidThumbBusy = false;
function vuoVidThumbApply( u, data )
{
	var t = document.querySelectorAll( '.vuo-st-bg.vuo-st-bgvid' );
	for ( var i = 0; i < t.length; i++ )
	{
		if ( t[i].getAttribute( 'data-u' ) === u )
		{
			t[i].style.backgroundImage = 'url("' + data + '")';
			t[i].classList.add( 'vuo-st-bgthumb' );
		}
	}
}

function vuoVidThumbNext()
{
	if ( vuoVidThumbBusy || !vuoVidThumbQ.length ) return;
	vuoVidThumbBusy = true;
	var u = vuoVidThumbQ.shift(), done = false, blob = null, v = document.createElement( 'video' ), to = null, seekT = null;
	var fin = function( data )
	{
		if ( done ) return;
		done = true;
		clearTimeout( to );
		clearTimeout( seekT );
		try
		{
			v.removeAttribute( 'src' );
			v.load();
		}
		catch ( e ) {}

		if ( blob )
		{
			try { URL.revokeObjectURL( blob ); } catch ( e ) {}
		}

		vuoVidThumbs[u] = data || '';
		if ( data ) vuoVidThumbApply( u, data );
		vuoVidThumbBusy = false;
		vuoVidThumbNext();
	};

	var grab = function()
	{
		try
		{
			var w = 320, h = Math.max( 1, Math.round( 320 * ( v.videoHeight || 9 ) / ( v.videoWidth || 16 ) ) ),
				c = document.createElement( 'canvas' );
			c.width = w;
			c.height = h;
			c.getContext( '2d' ).drawImage( v, 0, 0, w, h );
			fin( c.toDataURL( 'image/jpeg', 0.75 ) );
		}
		catch ( e )
		{
			fin( '' );
		}
	};

	to = setTimeout( function() { fin( '' ); }, 15000 );
	v.muted = true;
	v.preload = 'auto';
	v.addEventListener( 'loadeddata', function()
	{
		seekT = setTimeout( grab, 8000 );
		try
		{
			v.currentTime = ( isFinite( v.duration ) && v.duration > 0 ) ? v.duration / 2 : 0.5;
		}
		catch ( e )
		{
			grab();
		}
	} );

	v.addEventListener( 'seeked', grab );
	v.addEventListener( 'error', function() { fin( '' ); } );
	try
	{
		var xhr = new XMLHttpRequest();
		xhr.open( 'GET', u, true );
		xhr.responseType = 'blob';
		xhr.onload = function()
		{
			if ( done ) return;
			if ( ( xhr.status === 200 || xhr.status === 0 ) && xhr.response && xhr.response.size > 0 )
			{
				try
				{
					blob = URL.createObjectURL( xhr.response );
					v.src = blob;
					return;
				}
				catch ( e ) {}
			}

			v.src = u;
		};

		xhr.onerror = function()
		{
			if ( !done ) v.src = u;
		};

		xhr.send();
	}
	catch ( e )
	{
		v.src = u;
	}
}

function vuoVidThumbScan()
{
	if ( !vuoSt.open ) return;
	var t = document.querySelectorAll( '.vuo-st-bg.vuo-st-bgvid:not(.vuo-st-bgthumb)' );
	for ( var i = 0; i < t.length; i++ )
	{
		var u = t[i].getAttribute( 'data-u' );
		if ( !u || !t[i].offsetParent ) continue;
		if ( vuoVidThumbs[u] === undefined )
		{
			vuoVidThumbs[u] = null;
			vuoVidThumbQ.push( u );
		}
		else if ( vuoVidThumbs[u] ) vuoVidThumbApply( u, vuoVidThumbs[u] );
	}

	vuoVidThumbNext();
}

function vuoBgTile( b )
{
	var sel = vuoBgIsOn( b.url ), vid = vuoIsVideo( b.url ), lock = vuoBgLocked( b.url ), th = ( vid && vuoVidThumbs[ b.url ] ) || '';
	return '<div class="vuo-st-bg' +
		( sel ? ' vuo-sel' : '' ) + ( vid ? ' vuo-st-bgvid' : '' ) + ( th ? ' vuo-st-bgthumb' : '' ) + ( lock ? ' vuo-st-bglock' : '' ) +
		'" data-u="' + vuoEsc( b.url ) + '" title="' + vuoEsc( b.name ) + '"' +
		( vid ? ( th ? ' style="background-image:url(\'' + th + '\')"' : '' ) : ' style="background-image:url(\'' + vuoEsc( b.url ) + '\')"' ) + '>' +
		( vid ? vuoMpIco( 'play' ) : '' ) +
		'</div>';
}

function vuoBgCount( arr )
{
	var n = 0;
	for ( var i = 0; i < arr.length; i++ )
	{
		if ( vuoBgIsOn( arr[i].url ) ) n++;
	}

	return n;
}

function vuoBgFold( key, tab, shut )
{
	var fl = vuoFoldList().slice(), i = fl.indexOf( 'bg_pictures' ), close = ( key === tab && !shut );
	if ( close ) fl.push( 'bg_pictures' );
	else if ( i >= 0 ) fl.splice( i, 1 );
	if ( close || i >= 0 )
	{
		vuoCfg.stFold = fl;
		vuoSaveCfg();
	}

	var grid = vuoSt.panel.querySelector( '.vuo-st-foldbody' );
	if ( grid ) grid.scrollTop = 0;
	vuoSt.bgTab = key;
	vuoUiPlay( close ? 'back' : 'accept' );
	vuoStRenderBg();
}

function vuoStRenderBg()
{
	var list = vuoEl( 'vuo_st_bglist' );
	if ( !list ) return;
	var on = vuoCfg.bgOn || [], old = list.querySelector( '.vuo-st-foldbody' ), y = old ? old.scrollTop : 0;
	var tab = vuoSt.bgTab || ( vuoBgCount( vuoSt.bgs ) && !vuoBgCount( vuoSt.defbgs ) ? 'cus' : 'def' ),
		arr = tab === 'cus' ? vuoSt.bgs : vuoSt.defbgs, shut = vuoFoldList().indexOf( 'bg_pictures' ) >= 0;
	function vuoBgHead( key, label, l )
	{
		var n = vuoBgCount( l );
		return '<div class="vuo-st-folder' + ( key === tab && !shut ? ' open' : '' ) + '" data-fold="' + key + '"><span class="vuo-st-foldname">' +
			label + '</span><span class="vuo-st-foldcount">' + ( n ? '<b>' + n + '</b> / ' : '' ) + l.length + '</span></div>';
	}

	var h = '<div class="vuo-st-folders">' +
		vuoBgHead( 'def', vuoT( 'default_3d' ), vuoSt.defbgs ) + vuoBgHead( 'cus', vuoT( 'custom' ), vuoSt.bgs ) + '</div>';
	if ( !shut )
	{
		h += '<div class="vuo-st-foldbody">';
		if ( tab === 'def' )
			h += '<div class="vuo-st-bg vuo-st-bgdefault' + ( on.length === 0 ? ' vuo-sel' : '' ) + '" data-u=""><span class="vuo-st-bgname">' +
				vuoT( 'bg_original' ) + '</span></div>';
		for ( var j = 0; j < arr.length; j++ )
		{
			h += vuoBgTile( arr[j] );
		}

		h += '</div>';
	}

	h += '<div class="vuo-st-bgempty">' + vuoTipOpen( 'bgs' ) + '<span class="vuo-st-copy" title="Click to copy the path from your Steam folder">' +
		( vuoSt.bgs.length ? vuoT( 'add_images' ) : vuoT( 'drop_images' ) ) + '<br><b>garrysmod/materials/vuo_backgrounds/</b></span>' +
		'<span class="vuo-mp-fmt">.png / .jpg / .webm</span><span class="vuo-mp-fmt" data-l="bg_res">' + vuoT( 'bg_res' ) +
		'</span><span class="vuo-mp-msg"></span>' + VUO_TIP_END + '</div>';

	list.innerHTML = h;
	if ( !shut ) list.querySelector( '.vuo-st-foldbody' ).scrollTop = y;
	var bgCopy = list.querySelector( '.vuo-st-bgempty .vuo-st-copy' );
	if ( bgCopy )
		bgCopy.addEventListener( 'click', function()
		{
			vuoCopyPath( [ 'materials', 'vuo_backgrounds' ], list.querySelector( '.vuo-st-bgempty .vuo-mp-msg' ) );
		} );

	var folds = list.querySelectorAll( '.vuo-st-folder' );
	for ( var f = 0; f < folds.length; f++ )
	{
		folds[f].addEventListener( 'click', function() { vuoBgFold( this.getAttribute( 'data-fold' ), tab, shut ); } );
	}

	var it = list.querySelectorAll( '.vuo-st-bg' );
	for ( var k = 0; k < it.length; k++ )
	{
		it[k].addEventListener( 'click', function()
		{
			vuoSt.bgTab = tab;
			vuoBgToggle( this.getAttribute( 'data-u' ) );
		} );
	}
}
