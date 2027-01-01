var vuoMusic = {
	built: false, open: false, audio: null, panel: null, tracks: [], idx: -1, loadTok: 0, shuffle: false, repeat: 'off', filter: '', disabled: [],
	artUrl: null,
	players: [], ai: 0, blobUrls: [ null, null ], vol: 0.7, xfTok: 0, xfTimer: null, xfActive: false, xfArmed: false, xfNext: -1, xfBlob: null,
	seekUntil: 0, away: false, awayResume: false,
	durations: {}, durScanning: false, np: null, meta: {}, metaScanning: false, resumeAfter: false
};

function vuoMusicRightSide()
{
	var o = document.querySelector( '[ng-controller="ControllerMain"] .options' );
	var vanilla = o && getComputedStyle( o ).position === 'absolute';
	return !vanilla;
}

function vuoMusicBuild()
{
	if ( vuoMusic.built ) return;
	vuoMusic.built = true;
	var right = vuoMusicRightSide();

	var a0 = document.createElement( 'audio' );
	a0.id = 'vuo_audio0';
	var a1 = document.createElement( 'audio' );
	a1.id = 'vuo_audio1';
	document.body.appendChild( a0 );
	document.body.appendChild( a1 );
	vuoMusic.players = [ a0, a1 ];
	vuoMusic.ai = 0;
	vuoMusic.audio = a0;

	var btn = document.createElement( 'div' );
	btn.id = 'vuo_music_btn';
	btn.className = 'vuo-corner-btn';
	btn.style.cssText = [ 'position:fixed', 'top:5px', 'right:50px',
		'z-index:9999', 'display:flex', 'align-items:center', 'box-sizing:border-box',
		'height:40px', 'padding:0 10px 0 12px', 'cursor:pointer', 'white-space:nowrap', 'user-select:none' ].join( ';' );
	btn.innerHTML = vuoIcon( 'music' ) + '<span class="vuo-nav-eq"><i></i><i></i><i></i></span>' +
		'<span id="vuo_music_label" class="vuo-navlabel" style="margin-left:7px;"></span>';
	btn.querySelector( '#vuo_music_label' ).textContent = vuoNavLabel( 'music' );
	btn.addEventListener( 'mouseenter', function() { vuoUiPlay( 'focus' ); } );
	btn.addEventListener( 'click', function()
	{
		vuoMusicToggle();
		vuoUiPlay( vuoMusic.open ? 'accept' : 'back' );
	} );

	btn.style.opacity = '0.45';
	document.body.appendChild( btn );
	vuoMusic.btn = btn;

	var p = document.createElement( 'div' );
	p.id = 'vuo_music_panel';
	p.style.right = '5px';
	p.innerHTML =
		'<div class="vuo-mp-head"><span class="vuo-mp-title">' + vuoIcon( 'music' ) +
			'<span id="vuo_mp_title_txt">Music</span></span><span id="vuo_mp_close" class="vuo-mp-close">' + vuoMpIco( 'close' ) + '</span></div>' +
		'<div class="vuo-mp-body">' +
			'<div class="vuo-mp-left">' +
				'<div class="vuo-mp-toprow">' +
					'<div id="vuo_mp_art" class="vuo-mp-art">' + vuoMpIco( 'music' ) + '</div>' +
					'<div class="vuo-mp-nowtxt"><div id="vuo_mp_nowname" class="vuo-mp-nowname">&mdash;</div>' +
						'<div id="vuo_mp_nowartist" class="vuo-mp-nowartist"></div></div>' +
					'<div class="vuo-mp-ctrls">' +
						'<div id="vuo_mp_shuffle" class="vuo-mp-tg" data-tip="shuffle">' + vuoMpIco( 'shuffle' ) + '</div>' +
						'<div id="vuo_mp_prev" class="vuo-mp-btn vuo-mp-skip vuo-skip-prev">' + vuoMpIco( 'prev' ) + '</div>' +
						'<div id="vuo_mp_play" class="vuo-mp-btn vuo-mp-play">' + vuoMpIco( 'play' ) + vuoMpIco( 'pause' ) + '</div>' +
						'<div id="vuo_mp_next" class="vuo-mp-btn vuo-mp-skip vuo-skip-next">' + vuoMpIco( 'next' ) + '</div>' +
						'<div id="vuo_mp_repeat" class="vuo-mp-tg" data-tip="repeat">' + vuoMpIco( 'repeat' ) + '</div>' +
					'</div>' +
				'</div>' +
				'<div class="vuo-mp-seekrow"><span id="vuo_mp_cur">0:00</span>' +
					'<div id="vuo_mp_seek" class="vuo-mp-seek"><div id="vuo_mp_seekfill" class="vuo-mp-seekfill"></div>' +
					'</div><span id="vuo_mp_dur">0:00</span></div>' +
				'<div class="vuo-mp-strip">' +
					'<div id="vuo_mp_crossfade" class="vuo-mp-tg" data-tip="crossfade">' + vuoMpIco( 'crossfade' ) + '</div>' +
					'<div id="vuo_mp_expand" class="vuo-mp-tg vuo-mp-expand">' + vuoMpIco( 'expand' ) + '</div>' +
					'<div class="vuo-mp-volrow"><span class="vuo-mp-volicon vuo-volicon">' + vuoMpIco( 'vol' ) +
						'</span><div class="vuo-mp-vol"><div id="vuo_mp_volfill" class="vuo-mp-volfill"></div></div></div>' +
				'</div>' +
				'<span id="vuo_mp_tip" class="vuo-mp-tip"></span>' +
			'</div>' +
			'<div class="vuo-mp-right">' +
				'<div class="vuo-mp-listhead"><span class="vuo-mp-listlbl" data-l="tracks">Tracks</span>' +
					'<span id="vuo_mp_listcount" class="vuo-mp-listcount"></span></div>' +
				'<label class="vuo-mp-searchrow">' + vuoMpIco( 'search' ) +
					'<input id="vuo_mp_search" class="vuo-mp-search" type="text" placeholder="Search tracks&hellip;"></label>' +
				'<div id="vuo_mp_list" class="vuo-mp-list"></div>' +
				'<div class="vuo-mp-foot">' + vuoTipOpen( 'music' ) +
					'<span id="vuo_mp_folder" class="vuo-mp-folder" title="Click to copy the path from your Steam folder">' +
					'<span data-l="add_music">Add more music to</span><br><b>garrysmod/sound/vuo_music/</b></span>' +
					'<span class="vuo-mp-fmt">.mp3 / .ogg / .wav / .flac</span><span id="vuo_mp_msg" class="vuo-mp-msg"></span>' + VUO_TIP_END +
					'</div>' +
			'</div>' +
		'</div>';

	document.body.appendChild( p );
	vuoMusic.panel = p;
	vuoEl( 'vuo_mp_title_txt' ).textContent = vuoNavLabel( 'music' );
	vuoNpBuild();
	vuoLocApply();

	vuoWrapSounds();
	vuoPanelSounds( p,
		'.vuo-mp-btn,.vuo-mp-tg,.vuo-mp-item,.vuo-mp-en,.vuo-mp-art,.vuo-mp-close,.vuo-mp-search,.vuo-mp-listhead,.vuo-volicon,.vuo-st-tiphead',
		'.vuo-mp-btn,.vuo-mp-item,.vuo-mp-art,.vuo-mp-expand' );
	vuoEl( 'vuo_mp_close' ).addEventListener( 'click', function()
	{
		vuoUiPlay( 'back' );
		vuoMusicToggle();
	} );

	vuoEl( 'vuo_mp_play' ).addEventListener( 'click', vuoMusicPlayPause );
	vuoEl( 'vuo_mp_prev' ).addEventListener( 'click', vuoMusicPrev );
	vuoEl( 'vuo_mp_next' ).addEventListener( 'click', function() { vuoMusicNext( false ); } );
	vuoEl( 'vuo_mp_shuffle' ).addEventListener( 'click', vuoMusicToggleShuffle );
	vuoEl( 'vuo_mp_repeat' ).addEventListener( 'click', vuoMusicCycleRepeat );
	vuoEl( 'vuo_mp_search' ).addEventListener( 'input', function()
	{
		vuoMusic.filter = ( this.value || '' ).toLowerCase();
		vuoMusicRenderList();
	} );

	vuoEl( 'vuo_mp_crossfade' ).addEventListener( 'click', vuoMusicToggleCrossfade );
	p.querySelector( '.vuo-mp-listhead' ).addEventListener( 'click', function()
	{
		vuoCfg.mpListShut = !vuoCfg.mpListShut;
		vuoMusicSyncState();
		vuoMusicWide();
		vuoPositionPanel( vuoMusic.panel, vuoMusic.btn );
		vuoSaveCfg();
		vuoUiPlay( vuoCfg.mpListShut ? 'back' : 'accept' );
	} );

	var vuoMpTgs = p.querySelectorAll( '.vuo-mp-tg[data-tip]' );
	for ( var ti = 0; ti < vuoMpTgs.length; ti++ )
	{
		vuoMpTgs[ti].addEventListener( 'mouseenter', function()
		{
			var tp = vuoEl( 'vuo_mp_tip' ), lf = p.querySelector( '.vuo-mp-left' );
			if ( !tp || !lf ) return;
			tp._el = this;
			tp.textContent = vuoMpTipText( this );
			var r = vuoRect( this ), pr = vuoRect( lf ), hw = tp.offsetWidth / 2 + 4;
			tp.style.left = Math.round( Math.max( hw, Math.min( lf.clientWidth - hw, r.left - pr.left + r.width / 2 ) ) ) + 'px';
			tp.style.top = Math.round( r.top - pr.top - 6 ) + 'px';
			tp.classList.add( 'vuo-on' );
		} );

		vuoMpTgs[ti].addEventListener( 'mouseleave', function()
		{
			var tp = vuoEl( 'vuo_mp_tip' );
			if ( tp && tp._el === this )
			{
				tp._el = null;
				tp.classList.remove( 'vuo-on' );
			}
		} );
	}

	vuoDragBind( vuoEl( 'vuo_mp_seek' ), function( f )
	{
		var au = vuoMusic.audio;
		if ( au && au.duration ) au.currentTime = f * au.duration;
		vuoEl( 'vuo_mp_seekfill' ).style.width = ( f * 100 ) + '%';
		var nf = vuoEl( 'vuo_np_seekfill' );
		if ( nf ) nf.style.width = ( f * 100 ) + '%';
	} );

	vuoDragBind( p.querySelector( '.vuo-mp-vol' ), vuoSetVol, vuoSaveCfg );
	p.querySelector( '.vuo-mp-volicon' ).addEventListener( 'click', vuoMuteToggle );
	vuoMusic.vol = ( vuoCfg.vol != null ? vuoCfg.vol : 0.7 );
	a0.volume = vuoMusic.vol;
	a1.volume = vuoMusic.vol;
	vuoVolUi();

	vuoEl( 'vuo_mp_folder' ).addEventListener( 'click', function()
	{
		vuoCopyPath( [ 'sound', 'vuo_music' ], vuoEl( 'vuo_mp_msg' ) );
	} );

	p.addEventListener( 'click', vuoTipClick );

	function vuoSeekMark()
	{
		vuoMusic.seekUntil = Date.now() + 2500;
	}

	function vuoBindAudio( au )
	{
		au.addEventListener( 'timeupdate', function()
		{
			if ( this !== vuoMusic.audio ) return;
			var pct = ( this.duration ? ( this.currentTime / this.duration * 100 ) : 0 ) + '%', cur = vuoFmt( this.currentTime ),
				dur = vuoFmt( this.duration );
			vuoEl( 'vuo_mp_cur' ).textContent = cur;
			vuoEl( 'vuo_mp_dur' ).textContent = dur;
			vuoEl( 'vuo_mp_seekfill' ).style.width = pct;
			var nf = vuoEl( 'vuo_np_seekfill' );
			if ( nf )
			{
				nf.style.width = pct;
				vuoEl( 'vuo_np_cur' ).textContent = cur;
				vuoEl( 'vuo_np_dur' ).textContent = dur;
			}

			var tf = vuoEl( 'vuo_toast_fill' );
			if ( tf ) tf.style.width = pct;
			vuoMaybeCrossfade( this );
		} );

		au.addEventListener( 'ended', function()
		{
			if ( this !== vuoMusic.audio || vuoMusic.xfActive ) return;
			if ( vuoMusic.panel ) vuoMusic.panel.classList.remove( 'vuo-playing' );
			vuoMusicNext( true );
		} );

		au.addEventListener( 'play', function()
		{
			if ( this !== vuoMusic.audio ) return;
			if ( vuoMusic.panel ) vuoMusic.panel.classList.add( 'vuo-playing' );
			vuoNpRefresh();
			vuoToastNew();
		} );

		au.addEventListener( 'pause', function()
		{
			if ( this !== vuoMusic.audio || vuoMusic.xfActive ) return;
			if ( vuoMusic.panel ) vuoMusic.panel.classList.remove( 'vuo-playing' );
			vuoNpRefresh();
		} );

		au.addEventListener( 'seeking', vuoSeekMark );
		au.addEventListener( 'seeked', vuoSeekMark );
	}

	vuoBindAudio( a0 );
	vuoBindAudio( a1 );

	var lastT = -1, stall = 0;
	setInterval( function()
	{
		var a = vuoMusic.audio;
		if ( !a || a.paused || a.ended || !a.src || a.seeking || vuoMusic.xfActive || Date.now() < vuoMusic.seekUntil )
		{
			stall = 0;
			lastT = a ? a.currentTime : -1;
			return;
		}

		var t = a.currentTime;
		if ( t === lastT )
		{
			stall++;
			if ( stall >= 3 )
			{
				try { a.currentTime = t + 0.3; } catch ( e ) {}
				stall = 0;
			}
		}
		else
		{
			stall = 0;
		}

		lastT = t;
	}, 1000 );

	vuoMusicRenderList();
	vuoMusicSyncState();
}

var vuoMpFit = { wH: 0, nH: 0, sH: 0, key: '', wide: false, w: 0, nw: 0, again: 0 };
function vuoMpMenuBoxes()
{
	var out = [], els = document.querySelectorAll( 'div[ng-controller="ControllerMain"] .options ul li a, div[ng-controller="ControllerMain"] .options ul li:first-child img, #vuo_g10logo' );
	for ( var i = 0; i < els.length; i++ )
	{
		var r = vuoRect( els[i] );
		if ( r.width > 0 && r.height > 0 ) out.push( r );
	}

	return out;
}

function vuoMpCover( l, t, w, h, boxes )
{
	var a = 0, p = 32;
	for ( var i = 0; i < boxes.length; i++ )
	{
		var b = boxes[i], ox = Math.min( l + w, b.right + p ) - Math.max( l, b.left - p ),
			oy = Math.min( t + h, b.bottom + p ) - Math.max( t, b.top - p );
		if ( ox > 0 && oy > 0 ) a += ox * oy;
	}

	return a;
}

function vuoMpLeft( br, pw, W )
{
	var g = 6, l = br.right - pw;
	if ( l < g ) l = br.left;
	return Math.max( g, Math.min( l, W - pw - g ) );
}

function vuoMpRoom( br, M, m, top, h, boxes, W )
{
	var g = 6, fromRight = ( br.right - M >= g ), lim = fromRight ? 0 : W;
	for ( var i = 0; i < boxes.length; i++ )
	{
		var b = boxes[i];
		if ( b.bottom + 32 <= top || b.top - 32 >= top + h ) continue;
		if ( fromRight )
		{
			if ( b.left < br.right ) lim = Math.max( lim, b.right + 32 );
		}
		else if ( b.right > br.left ) lim = Math.min( lim, b.left - 32 );
	}

	var room = Math.floor( ( fromRight ? br.right - lim : lim - br.left ) / 10 ) * 10;
	return ( room < M && room >= m ) ? room : M;
}

function vuoMusicWide( force )
{
	var P = vuoMusic.panel;
	if ( !P ) return;
	var W = vuoVW(), cur = P.classList.contains( 'vuo-mp-wide' );
	if ( P.classList.contains( 'vuo-open' ) && P.offsetHeight )
	{
		if ( cur ) vuoMpFit.wH = P.offsetHeight;
		else if ( vuoCfg.mpListShut ) vuoMpFit.sH = P.offsetHeight;
		else vuoMpFit.nH = P.offsetHeight;
	}

	var br = vuoMusic.btn ? vuoRect( vuoMusic.btn ) : null;
	var key = [ Math.round( W ), Math.round( vuoVH() ), vuoZoom, br ? Math.round( br.left ) : 0, br ? Math.round( br.right ) : 0,
		br ? Math.round( br.bottom ) : 0, vuoCfg.menuLayout, vuoCfg.menuAlign, vuoCfg.loLogoAlign, vuoCfg.loBtnX, vuoCfg.loBtnY, vuoCfg.loLogoX,
		vuoCfg.loLogoY, vuoCfg.loLogoScale, vuoCfg.loLogoHide, vuoCfg.menuFontSize, vuoCfg.menuSpacing, vuoCfg.font, vuoCfg.mpListShut, vuoNavLang(),
		!!vuoMpFit.wH, !!vuoMpFit.nH, !!vuoMpFit.sH ].join( '|' );

	var now = Date.now(), redo = ( vuoMpFit.again > 0 && now >= vuoMpFit.again );
	if ( force || redo || key !== vuoMpFit.key )
	{
		vuoMpFit.key = key;
		vuoMpFit.again = redo ? 0 : now + 1200;
		var nmax = Math.min( 600, W - 20 ), canWide = ( W >= 900 && !vuoCfg.mpListShut ), wide = canWide, w = canWide ? 760 : nmax, nw = nmax;
		if ( br && br.width )
		{
			var boxes = vuoMpMenuBoxes();
			if ( boxes.length )
			{
				var top = br.bottom + 6, nh = vuoCfg.mpListShut ? ( vuoMpFit.sH || 220 ) : ( vuoMpFit.nH || Math.round( vuoVH() * 0.8 ) );
				nw = vuoMpRoom( br, nmax, 320, top, nh, boxes, W );
				if ( canWide )
				{
					var wh = vuoMpFit.wH || 452, ww = vuoMpRoom( br, 760, 640, top, wh, boxes, W );
					var cw = vuoMpCover( vuoMpLeft( br, ww, W ), top, ww, wh, boxes ), cn = vuoMpCover( vuoMpLeft( br, nw, W ), top, nw, nh, boxes );
					if ( vuoMpFit.wide ) cw *= 0.85;
					else cn *= 0.85;
					wide = ( cw <= cn );
					w = wide ? ww : nw;
				}
				else
				{
					wide = false;
					w = nw;
				}
			}
		}

		vuoMpFit.wide = wide;
		vuoMpFit.w = w;
		vuoMpFit.nw = nw;
	}

	vuoMpApplyWidth( P, W );
}

function vuoMpApplyWidth( P, W )
{
	P.classList.toggle( 'vuo-mp-wide', vuoMpFit.wide );
	var full = vuoMpFit.wide ? 760 : Math.min( 600, W - 20 );
	if ( vuoMpFit.w && vuoMpFit.w < full ) P.style.setProperty( 'width', vuoMpFit.w + 'px', 'important' );
	else P.style.removeProperty( 'width' );
}

function vuoMusicFitH()
{
	var P = vuoMusic.panel, btn = vuoMusic.btn;
	if ( !P || !btn ) return;
	var br = vuoRect( btn );
	if ( !br.width ) return;
	var body = P.querySelector( '.vuo-mp-body' ), left = P.querySelector( '.vuo-mp-left' ), right = P.querySelector( '.vuo-mp-right' ),
		list = P.querySelector( '.vuo-mp-list' );
	if ( !body || !left || !right || !list ) return;
	var W = vuoVW(), H = vuoVH(), g = 6, pad = 32, below = ( br.top + br.bottom ) / 2 < H / 2;
	var boxes = vuoMpMenuBoxes().concat( vuoNavOtherRows( btn ) );
	var r8 = function( v ) { return Math.round( v / 8 ); };
	var key = [ W, H, r8( br.left ), r8( br.top ), r8( br.right ), r8( br.bottom ), P.offsetWidth, list.scrollHeight, vuoMpFit.wide ? 1 : 0,
		vuoCfg.mpListShut ? 1 : 0 ].concat( boxes.map( function( b )
	{
		return r8( b.left ) + ':' + r8( b.top ) + ':' + r8( b.right ) + ':' + r8( b.bottom );
	} ) ).join( '|' );

	if ( vuoMusicFitH._key === key ) return;
	vuoMusicFitH._key = key;
	var room = function( w )
	{
		var l = vuoMpLeft( br, w, W ), lim = below ? H - g - ( br.bottom + g ) : ( br.top - g ) - g;
		for ( var i = 0; i < boxes.length; i++ )
		{
			var b = boxes[i];
			if ( b.right + pad <= l || b.left - pad >= l + w ) continue;
			if ( below )
			{
				if ( b.top - pad >= br.bottom + g ) lim = Math.min( lim, b.top - pad - ( br.bottom + g ) );
			}
			else if ( b.bottom + pad <= br.top - g ) lim = Math.min( lim, ( br.top - g ) - ( b.bottom + pad ) );
		}

		return Math.floor( lim / 8 ) * 8;
	};

	var need = function()
	{
		var head = P.offsetHeight - body.offsetHeight, rest = right.offsetHeight - list.offsetHeight, rows = Math.min( list.scrollHeight, 68 );
		return head + ( P.classList.contains( 'vuo-mp-wide' ) ? Math.max( left.offsetHeight, rest + rows ) : left.offsetHeight + rest + rows );
	};

	var least = function() { return P.offsetHeight - body.offsetHeight + left.offsetHeight; };
	P.classList.remove( 'vuo-mp-scroll' );
	P.style.removeProperty( 'max-height' );
	var lim = room( P.offsetWidth );
	if ( vuoMpFit.wide && lim < need() && vuoMpFit.nw )
	{
		var keepW = vuoMpFit.w;
		vuoMpFit.wide = false;
		vuoMpFit.w = vuoMpFit.nw;
		vuoMpApplyWidth( P, W );
		lim = room( P.offsetWidth );
		if ( lim < least() )
		{
			vuoMpFit.wide = true;
			vuoMpFit.w = keepW;
			vuoMpApplyWidth( P, W );
			return;
		}
	}

	if ( lim < P.offsetHeight && lim >= least() )
	{
		P.style.setProperty( 'max-height', lim + 'px', 'important' );
		if ( lim < need() ) P.classList.add( 'vuo-mp-scroll' );
	}
}

function vuoMusicToggle()
{
	if ( !vuoMusic.panel ) return;
	vuoMusic.open = !vuoMusic.open;
	if ( vuoMusic.open ) vuoCloseTopPanels( 'music' );
	if ( vuoMusic.open )
	{
		vuoMusicWide( true );
		vuoMusicFitH();
		vuoPositionPanel( vuoMusic.panel, vuoMusic.btn );
	}

	vuoMusic.panel.classList.toggle( 'vuo-open', vuoMusic.open );
	if ( vuoMusic.btn )
	{
		vuoMusic.btn.classList.toggle( 'vuo-btn-active', vuoMusic.open );
		vuoMusic.btn.style.opacity = vuoMusic.open ? '1' : '0.45';
	}

	if ( vuoMusic.open )
	{
		vuoScanDurations();
		vuoScanMeta();
	}
}

function vuoNpBuild()
{
	if ( vuoMusic.np ) return;
	var np = document.createElement( 'div' );
	np.id = 'vuo_np';
	np.className = 'vuo-np';
	np.innerHTML =
		'<div id="vuo_np_bg" class="vuo-np-bg"></div>' +
		'<div class="vuo-np-inner">' +
			'<div id="vuo_np_collapse" class="vuo-np-collapse" title="Back to player">' + vuoMpIco( 'close' ) + '</div>' +
			'<div id="vuo_np_art" class="vuo-np-art">' + vuoMpIco( 'music' ) + '</div>' +
			'<div class="vuo-np-info"><div id="vuo_np_title" class="vuo-np-title">&mdash;</div><div id="vuo_np_artist" class="vuo-np-artist"></div>' +
				'<div id="vuo_np_meta" class="vuo-np-meta"></div></div>' +
			'<div class="vuo-np-seekrow"><span id="vuo_np_cur">0:00</span>' +
				'<div id="vuo_np_seek" class="vuo-np-seek"><div id="vuo_np_seekfill" class="vuo-np-seekfill"></div>' +
				'</div><span id="vuo_np_dur">0:00</span></div>' +
			'<div class="vuo-np-ctrls">' +
				'<div id="vuo_np_shuffle" class="vuo-np-btn vuo-np-toggle" title="Shuffle">' + vuoMpIco( 'shuffle' ) + '</div>' +
				'<div id="vuo_np_prev" class="vuo-np-btn vuo-np-skip vuo-skip-prev" title="Previous">' + vuoMpIco( 'prev' ) + '</div>' +
				'<div id="vuo_np_play" class="vuo-np-btn vuo-np-play" title="Play / Pause">' + vuoMpIco( 'play' ) + vuoMpIco( 'pause' ) + '</div>' +
				'<div id="vuo_np_next" class="vuo-np-btn vuo-np-skip vuo-skip-next" title="Next">' + vuoMpIco( 'next' ) + '</div>' +
				'<div id="vuo_np_repeat" class="vuo-np-btn vuo-np-toggle" title="Repeat">' + vuoMpIco( 'repeat' ) + '</div>' +
			'</div>' +
			'<div class="vuo-np-volrow"><span class="vuo-np-volicon vuo-volicon" title="Mute">' + vuoMpIco( 'vol' ) +
				'</span><div id="vuo_np_vol" class="vuo-np-vol"><div id="vuo_np_volfill" class="vuo-np-volfill"></div></div></div>' +
			'<div id="vuo_np_yt" class="vuo-np-yt" title="Search this track on YouTube">' + vuoMpIco( 'yt' ) +
				'<span data-l="watch_yt">Watch on YouTube</span></div>' +
		'</div>';

	document.body.appendChild( np );
	vuoMusic.np = np;
	vuoPanelSounds( np, '.vuo-np-btn,.vuo-np-yt,.vuo-np-collapse,.vuo-volicon', '.vuo-np-btn,.vuo-np-yt' );
	vuoEl( 'vuo_np_collapse' ).addEventListener( 'click', vuoNpClose );
	vuoEl( 'vuo_np_play' ).addEventListener( 'click', vuoMusicPlayPause );
	vuoEl( 'vuo_np_prev' ).addEventListener( 'click', vuoMusicPrev );
	vuoEl( 'vuo_np_next' ).addEventListener( 'click', function() { vuoMusicNext( false ); } );
	vuoEl( 'vuo_np_shuffle' ).addEventListener( 'click', vuoMusicToggleShuffle );
	vuoEl( 'vuo_np_repeat' ).addEventListener( 'click', vuoMusicCycleRepeat );
	vuoDragBind( vuoEl( 'vuo_np_seek' ), function( f )
	{
		var au = vuoMusic.audio;
		if ( au && au.duration ) au.currentTime = f * au.duration;
		vuoEl( 'vuo_np_seekfill' ).style.width = ( f * 100 ) + '%';
		var mf = vuoEl( 'vuo_mp_seekfill' );
		if ( mf ) mf.style.width = ( f * 100 ) + '%';
	} );

	vuoDragBind( vuoEl( 'vuo_np_vol' ), vuoSetVol, vuoSaveCfg );
	np.querySelector( '.vuo-np-volicon' ).addEventListener( 'click', vuoMuteToggle );
	vuoEl( 'vuo_np_yt' ).addEventListener( 'click', vuoMusicYouTube );
	np.addEventListener( 'click', function( e )
	{
		if ( e.target === np || e.target === vuoEl( 'vuo_np_bg' ) ) vuoNpClose();
	} );

	var ex = vuoEl( 'vuo_mp_expand' );
	if ( ex ) ex.addEventListener( 'click', vuoNpOpen );
	var ar = vuoEl( 'vuo_mp_art' );
	if ( ar ) ar.addEventListener( 'click', vuoNpOpen );
}

function vuoNpOpen()
{
	var np = vuoEl( 'vuo_np' );
	if ( !np ) return;
	if ( vuoMusic.idx < 0 && vuoMusic.tracks.length ) vuoMusicLoad( 0, true );
	np.classList.add( 'vuo-open' );
	vuoNpRefresh();
}

function vuoNpClose()
{
	var np = vuoEl( 'vuo_np' );
	if ( np ) np.classList.remove( 'vuo-open' );
}

function vuoNpIsOpen()
{
	var np = vuoEl( 'vuo_np' );
	return !!( np && np.classList.contains( 'vuo-open' ) );
}

function vuoVolUi()
{
	var f = vuoMusic.vol, w = Math.round( f * 100 ) + '%', lv = f <= 0 ? '0' : ( f < 0.5 ? '1' : '2' );
	var a = vuoEl( 'vuo_mp_volfill' );
	if ( a ) a.style.width = w;
	var b = vuoEl( 'vuo_np_volfill' );
	if ( b ) b.style.width = w;
	var ic = document.querySelectorAll( '.vuo-volicon' );
	for ( var i = 0; i < ic.length; i++ ) ic[i].setAttribute( 'data-v', lv );
}

function vuoSetVol( f )
{
	vuoMusic.vol = f;
	vuoCfg.vol = f;
	if ( vuoMusic.audio && !vuoMusic.xfActive ) vuoMusic.audio.volume = f;
	vuoVolUi();
}

function vuoMuteToggle()
{
	if ( vuoMusic.vol > 0 )
	{
		vuoMusic.preMute = vuoMusic.vol;
		vuoSetVol( 0 );
	}
	else vuoSetVol( vuoMusic.preMute || 0.7 );

	vuoUiPlay( vuoMusic.vol > 0 ? 'accept' : 'back' );
	vuoSaveCfg();
}

var vuoToast = { el: null, url: '', until: 0, hover: false };
function vuoToastBuild()
{
	if ( vuoToast.el ) return vuoToast.el;
	var d = document.createElement( 'div' );
	d.id = 'vuo_toast';
	d.innerHTML =
		'<div id="vuo_toast_art" class="vuo-toast-art">' + vuoMpIco( 'music' ) + '</div>' +
		'<div class="vuo-toast-txt">' +
			'<div class="vuo-toast-lbl"><span class="vuo-toast-eq"><i></i><i></i><i></i></span><span data-l="now_playing">Now Playing</span></div>' +
			'<div id="vuo_toast_title" class="vuo-toast-title"></div>' +
			'<div id="vuo_toast_artist" class="vuo-toast-artist"></div>' +
		'</div>' +
		'<div id="vuo_toast_next" class="vuo-toast-next vuo-skip-next" title="Next">' + vuoMpIco( 'next' ) + '</div>' +
		'<div class="vuo-toast-bar"><div id="vuo_toast_fill" class="vuo-toast-fill"></div></div>';

	document.body.appendChild( d );
	vuoToast.el = d;
	vuoPanelSounds( d, '.vuo-toast-next', '.vuo-toast-next' );
	d.addEventListener( 'mouseenter', function() { vuoToast.hover = true; } );
	d.addEventListener( 'mouseleave', function()
	{
		vuoToast.hover = false;
		if ( d.classList.contains( 'vuo-open' ) ) vuoToast.until = Math.max( vuoToast.until, Date.now() + 1500 );
	} );

	d.addEventListener( 'click', function( e )
	{
		if ( e.target.closest( '.vuo-toast-next' ) )
		{
			vuoMusicNext( false );
			return;
		}

		vuoToast.until = 0;
		vuoToast.hover = false;
		if ( !vuoMusic.open )
		{
			vuoMusicToggle();
			vuoUiPlay( 'accept' );
		}
	} );

	vuoLocApply();
	return d;
}

function vuoToastRefresh()
{
	if ( !vuoToast || !vuoToast.el ) return;
	var m = vuoCurMeta();
	var t = vuoEl( 'vuo_toast_title' );
	if ( t && t.textContent !== m.title ) t.textContent = m.title;
	var a = vuoEl( 'vuo_toast_artist' );
	if ( a && a.textContent !== m.artist ) a.textContent = m.artist;
	var art = vuoEl( 'vuo_toast_art' ), u = vuoMusic.artUrl || '';
	if ( art && art._u !== u )
	{
		art._u = u;
		art.style.backgroundImage = u ? ( 'url("' + u + '")' ) : '';
		art.classList.toggle( 'has-art', !!u );
	}

	vuoToast.el.classList.toggle( 'vuo-playing', !!( vuoMusic.audio && vuoMusic.audio.src && !vuoMusic.audio.paused ) );
}

function vuoToastNew()
{
	var t = vuoMusic.tracks[ vuoMusic.idx ];
	if ( !t || t.url === vuoToast.url ) return;
	vuoToast.url = t.url;
	if ( vuoCfg.npToast === false || vuoMusic.open || vuoNpIsOpen() ) return;
	vuoToastBuild();
	vuoToastRefresh();
	vuoToast.until = Date.now() + 4500;
}

function vuoToastTick( onMain )
{
	var d = vuoToast.el;
	if ( !d ) return;
	var upd = !!( vuoUpd.el && vuoUpd.el.classList.contains( 'vuo-open' ) );
	var on = ( vuoToast.hover || Date.now() < vuoToast.until ) && onMain && !upd && !vuoUpd.ingame && !vuoSt.open && !vuoMusic.open &&
		!vuoOtherPanelOpen() && !vuoNpIsOpen() && vuoCfg.npToast !== false;
	if ( on )
	{
		var br = vuoRect( vuoMusic.btn );
		if ( br.width === 0 && br.height === 0 ) on = false;
	}

	if ( on ) vuoPositionPanel( d, vuoMusic.btn );
	else
	{
		vuoToast.until = 0;
		vuoToast.hover = false;
	}

	d.classList.toggle( 'vuo-open', on );
}

function vuoCurMeta()
{
	var t = ( vuoMusic.idx >= 0 && vuoMusic.tracks[ vuoMusic.idx ] ) ? vuoMusic.tracks[ vuoMusic.idx ] : null;
	if ( !t ) return { title: '-', artist: '', year: '', album: '' };
	var md = vuoMusic.meta[ t.url ] || {}, fn = vuoSplitName( t.name );
	return { title: md.title || fn.title || t.name, artist: md.artist || fn.artist || '', year: md.year || '', album: md.album || '' };
}

function vuoNpRefresh()
{
	vuoToastRefresh();
	var m = vuoCurMeta();
	var nn = vuoEl( 'vuo_mp_nowname' );
	if ( nn ) nn.textContent = m.title;
	var na = vuoEl( 'vuo_mp_nowartist' );
	if ( na ) na.textContent = m.artist;
	var np = vuoEl( 'vuo_np' );
	if ( !np ) return;
	var a = vuoEl( 'vuo_np_art' );
	if ( a )
	{
		if ( vuoMusic.artUrl )
		{
			a.style.backgroundImage = 'url("' + vuoMusic.artUrl + '")';
			a.classList.add( 'has-art' );
		}
		else
		{
			a.style.backgroundImage = '';
			a.classList.remove( 'has-art' );
		}
	}

	var bg = vuoEl( 'vuo_np_bg' );
	if ( bg ) bg.style.backgroundImage = vuoMusic.artUrl ? ( 'url("' + vuoMusic.artUrl + '")' ) : '';
	var t = vuoEl( 'vuo_np_title' );
	if ( t ) t.textContent = m.title;
	var ar = vuoEl( 'vuo_np_artist' );
	if ( ar ) ar.textContent = m.artist;
	var mp = [];
	if ( m.year ) mp.push( m.year );
	if ( m.album ) mp.push( m.album );
	var me = vuoEl( 'vuo_np_meta' );
	if ( me ) me.textContent = mp.join( '  •  ' );
	var playing = !!( vuoMusic.audio && vuoMusic.audio.src && !vuoMusic.audio.paused );
	np.classList.toggle( 'vuo-playing', playing );
	var sh = vuoEl( 'vuo_np_shuffle' );
	if ( sh ) sh.classList.toggle( 'on', !!vuoMusic.shuffle );
	var rp = vuoEl( 'vuo_np_repeat' );
	if ( rp )
	{
		rp.classList.toggle( 'on', vuoMusic.repeat !== 'off' );
		rp.classList.toggle( 'vuo-rep-one', vuoMusic.repeat === 'one' );
	}

	var vf = vuoEl( 'vuo_np_volfill' );
	if ( vf ) vf.style.width = Math.round( ( vuoMusic.vol || 0 ) * 100 ) + '%';
}

function vuoIsDisabled( i )
{
	var t = vuoMusic.tracks[i];
	return !!( t && vuoMusic.disabled.indexOf( t.name ) >= 0 );
}

function vuoEnabledCount()
{
	var c = 0;
	for ( var i = 0; i < vuoMusic.tracks.length; i++ )
		if ( !vuoIsDisabled( i ) ) c++;
	return c;
}

function vuoRandomEnabled()
{
	var pool = [];
	for ( var i = 0; i < vuoMusic.tracks.length; i++ )
	{
		if ( !vuoIsDisabled( i ) ) pool.push( i );
	}

	return pool.length ? pool[ Math.floor( Math.random() * pool.length ) ] : -1;
}

function vuoMusicToggleTrack( i )
{
	if ( i < 0 || i >= vuoMusic.tracks.length ) return;
	var nm = vuoMusic.tracks[i].name, p = vuoMusic.disabled.indexOf( nm ), enabling = ( p >= 0 );
	if ( p >= 0 ) vuoMusic.disabled.splice( p, 1 );
	else vuoMusic.disabled.push( nm );
	vuoCfg.disabled = vuoMusic.disabled;
	vuoMusicRenderList();
	vuoSaveCfg();
	vuoUiPlay( enabling ? 'accept' : 'back' );
}

function vuoSplitName( nm )
{
	var s = ( nm || '' ).replace( /\.(mp3|ogg|wav|flac)$/i, '' );

	var m = s.match( /^(.+?)\s*[-–—]\s+(.+)$/ ) || s.match( /^(.+?)\s+[-–—]\s*(.+)$/ );
	if ( m && m[1].trim() && m[2].trim() ) return { artist: m[1].trim(), title: m[2].trim() };
	return { artist: '', title: s };
}

function vuoSetNowText( nm )
{
	vuoNpRefresh();
}

function vuoScanDurations()
{
	if ( vuoMusic.durScanning || !vuoMusic.tracks.length ) return;
	vuoMusic.durScanning = true;
	var i = 0;
	function step()
	{
		while ( i < vuoMusic.tracks.length && vuoMusic.durations[ vuoMusic.tracks[i].url ] !== undefined ) i++;
		if ( i >= vuoMusic.tracks.length )
		{
			vuoMusic.durScanning = false;
			return;
		}

		var t = vuoMusic.tracks[i];
		function save( d )
		{
			vuoMusic.durations[ t.url ] = ( isFinite( d ) && d > 0 ) ? d : 0;
			vuoUpdateDurCell( t.url );
			i++;
			setTimeout( step, 40 );
		}

		if ( /\.(ogg|oga|opus)$/i.test( t.url ) )
		{
			vuoOggDurationUrl( t.url, save );
			return;
		}

		var a = new Audio(), done = false;
		function fin( d )
		{
			if ( done ) return;
			done = true;
			try { a.src = ''; } catch ( e ) {}
			if ( isFinite( d ) && d > 0 ) save( d );
			else vuoBlobDuration( t.url, save );
		}

		a.preload = 'metadata';
		a.addEventListener( 'loadedmetadata', function() { fin( a.duration ); } );
		a.addEventListener( 'error', function() { fin( 0 ); } );
		setTimeout( function() { fin( 0 ); }, 6000 );
		try
		{
			a.src = t.url;
		}
		catch ( e )
		{
			fin( 0 );
		}
	}

	step();
}

function vuoBlobMeasure( blob, cb )
{
	var fired = false;
	function end( d )
	{
		if ( fired ) return;
		fired = true;
		cb( ( isFinite( d ) && d > 0 ) ? d : 0 );
	}

	try
	{
		var u = URL.createObjectURL( blob ), a = new Audio();
		function done( d )
		{
			try { a.src = ''; } catch ( e ) {}
			try { URL.revokeObjectURL( u ); } catch ( e ) {}
			end( d );
		}

		function check()
		{
			if ( isFinite( a.duration ) && a.duration > 0 ) done( a.duration );
		}

		a.preload = 'metadata';
		a.addEventListener( 'loadedmetadata', check );
		a.addEventListener( 'durationchange', check );
		a.addEventListener( 'error', function() { done( 0 ); } );
		setTimeout( function() { done( a.duration ); }, 15000 );
		a.src = u;
	}
	catch ( e )
	{
		end( 0 );
	}
}

function vuoBlobDuration( url, cb )
{
	try
	{
		var xhr = new XMLHttpRequest();
		xhr.open( 'GET', url, true );
		xhr.responseType = 'blob';
		xhr.onload = function()
		{
			if ( !( xhr.status === 200 || xhr.status === 0 ) || !xhr.response || !xhr.response.size )
			{
				cb( 0 );
				return;
			}

			vuoBlobMeasure( xhr.response, cb );
		};

		xhr.onerror = function() { cb( 0 ); };
		xhr.send();
	}
	catch ( e )
	{
		cb( 0 );
	}
}

function vuoOggDuration( b )
{
	if ( !b || b.length < 64 || !( b[0] === 0x4F && b[1] === 0x67 && b[2] === 0x67 && b[3] === 0x53 ) ) return 0;
	var p = 27 + b[26], rate = 0, skip = 0;
	if ( b[p] === 0x01 && vuoIndexOfAscii( b.subarray( p + 1, p + 7 ), 'vorbis', 0 ) === 0 )
		rate = ( b[ p + 12 ] | ( b[ p + 13 ] << 8 ) | ( b[ p + 14 ] << 16 ) | ( b[ p + 15 ] << 24 ) ) >>> 0;
	else if ( vuoIndexOfAscii( b.subarray( p, p + 8 ), 'OpusHead', 0 ) === 0 )
	{
		rate = 48000;
		skip = b[ p + 10 ] | ( b[ p + 11 ] << 8 );
	}

	if ( !rate ) return 0;
	for ( var i = b.length - 27; i >= 0; i-- )
	{
		if ( b[i] !== 0x4F || b[ i + 1 ] !== 0x67 || b[ i + 2 ] !== 0x67 || b[ i + 3 ] !== 0x53 || b[ i + 4 ] !== 0 )
			continue;
		var lo = ( b[ i + 6 ] | ( b[ i + 7 ] << 8 ) | ( b[ i + 8 ] << 16 ) | ( b[ i + 9 ] << 24 ) ) >>> 0,
			hi = ( b[ i + 10 ] | ( b[ i + 11 ] << 8 ) | ( b[ i + 12 ] << 16 ) | ( b[ i + 13 ] << 24 ) ) >>> 0;
		if ( lo === 0xFFFFFFFF && hi === 0xFFFFFFFF ) continue;
		var g = hi * 4294967296 + lo - skip;
		return g > 0 ? g / rate : 0;
	}

	return 0;
}

function vuoOggDurationUrl( url, cb )
{
	try
	{
		var xhr = new XMLHttpRequest();
		xhr.open( 'GET', url, true );
		xhr.responseType = 'arraybuffer';
		xhr.onload = function()
		{
			if ( !( xhr.status === 200 || xhr.status === 0 ) || !xhr.response || !xhr.response.byteLength )
			{
				cb( 0 );
				return;
			}

			var d = 0;
			try
			{
				d = vuoOggDuration( new Uint8Array( xhr.response ) );
			}
			catch ( e )
			{
				d = 0;
			}

			if ( d > 0 ) cb( d );
			else vuoBlobMeasure( new Blob( [ xhr.response ] ), cb );
		};

		xhr.onerror = function() { cb( 0 ); };
		xhr.send();
	}
	catch ( e )
	{
		cb( 0 );
	}
}

function vuoUpdateDurCell( url )
{
	var list = vuoEl( 'vuo_mp_list' );
	if ( !list ) return;
	for ( var i = 0; i < vuoMusic.tracks.length; i++ )
	{
		if ( vuoMusic.tracks[i].url === url )
		{
			var c = list.querySelector( '.vuo-mp-dur[data-i="' + i + '"]' );
			if ( c )
			{
				var d = vuoMusic.durations[url];
				c.textContent = ( d > 0 ) ? vuoFmt( d ) : '';
			}
		}
	}
}

function vuoEsc( s )
{
	return String( s == null ? '' : s ).replace( /&/g, '&amp;' ).replace( /</g, '&lt;' ).replace( />/g, '&gt;' ).replace( /"/g, '&quot;' );
}

function vuoStreamTags( url, cb )
{
	if ( typeof fetch !== 'function' || !window.ReadableStream || !/^(https?|blob|data):/i.test( url ) )
	{
		cb( null );
		return;
	}

	var fired = false;
	function fin( v )
	{
		if ( fired ) return;
		fired = true;
		cb( v );
	}

	var CAP = 12 * 1024 * 1024;
	try
	{
		fetch( url ).then( function( res )
		{
			if ( !res.body )
			{
				fin( null );
				return;
			}

			var reader = res.body.getReader(), chunks = [], got = 0, lastChk = 0;
			function tryParse()
			{
				var buf = new Uint8Array( got ), off = 0;
				for ( var k = 0; k < chunks.length; k++ )
				{
					buf.set( chunks[k], off );
					off += chunks[k].length;
				}

				var tg = null;
				try { tg = vuoParseTags( buf ); } catch ( e ) {}
				return ( tg && ( tg.artist || tg.title || tg.year || tg.album ) ) ? tg : null;
			}

			( function pump()
			{
				reader.read().then( function( r )
				{
					if ( r.value )
					{
						chunks.push( r.value );
						got += r.value.length;
					}

					var found = null;
					if ( r.done || got >= CAP || got - lastChk >= 262144 )
					{
						lastChk = got;
						found = tryParse();
					}

					if ( found || r.done || got >= CAP )
					{
						try { reader.cancel(); } catch ( e ) {}
						fin( found );
						return;
					}

					pump();
				} ).catch ( function() { fin( null ); } );
			} )();
		} ).catch ( function() { fin( null ); } );
	}
	catch ( e )
	{
		fin( null );
	}
}

function vuoScanMeta()
{
	if ( vuoMusic.metaScanning || !vuoMusic.tracks.length ) return;
	vuoMusic.metaScanning = true;
	var i = 0;
	function step()
	{
		while ( i < vuoMusic.tracks.length && vuoMusic.meta[ vuoMusic.tracks[i].url ] ) i++;
		if ( i >= vuoMusic.tracks.length )
		{
			vuoMusic.metaScanning = false;
			return;
		}

		var t = vuoMusic.tracks[i], ci = i;
		function commit( tg )
		{
			if ( tg && ( tg.artist || tg.title || tg.year || tg.album ) ) vuoMusic.meta[ t.url ] = tg;
			vuoUpdateRowMeta( ci );
			if ( ci === vuoMusic.idx ) vuoNpRefresh();
			i = ci + 1;
			setTimeout( step, 25 );
		}

		vuoStreamTags( t.url, function( tg )
		{
			if ( tg && ( tg.artist || tg.title || tg.year || tg.album ) ) commit( tg );
			else vuoBlobTags( t.url, commit );
		} );
	}

	step();
}

function vuoBlobTags( url, cb )
{
	try
	{
		var xhr = new XMLHttpRequest();
		xhr.open( 'GET', url, true );
		xhr.responseType = 'arraybuffer';
		var done = false;
		xhr.onload = function()
		{
			if ( done ) return;
			done = true;
			var tg = null;
			try
			{
				if ( xhr.response ) tg = vuoParseTags( new Uint8Array( xhr.response ) );
			}
			catch ( e )
			{
				vuoWarn( 'reading the song info', e );
			}

			cb( tg );
		};

		xhr.onerror = function()
		{
			if ( done ) return;
			done = true;
			cb( null );
		};

		try
		{
			xhr.send();
		}
		catch ( e )
		{
			done = true;
			cb( null );
		}
	}
	catch ( e )
	{
		cb( null );
	}
}

function vuoUpdateRowMeta( i )
{
	var list = vuoEl( 'vuo_mp_list' );
	if ( !list || i < 0 || i >= vuoMusic.tracks.length ) return;
	var row = list.querySelector( '.vuo-mp-item[data-i="' + i + '"]' );
	if ( !row ) return;
	var meta = row.querySelector( '.vuo-mp-meta' );
	if ( !meta ) return;
	var md = vuoMusic.meta[ vuoMusic.tracks[i].url ] || {}, sp = vuoSplitName( vuoMusic.tracks[i].name );
	var nameEl = meta.querySelector( '.vuo-mp-name' );
	if ( nameEl ) nameEl.textContent = md.title || sp.title;
	var artist = md.artist || sp.artist, artEl = meta.querySelector( '.vuo-mp-artist' );
	if ( artist )
	{
		if ( !artEl )
		{
			artEl = document.createElement( 'span' );
			artEl.className = 'vuo-mp-artist';
			meta.appendChild( artEl );
		}

		artEl.textContent = artist;
	}
	else if ( artEl )
	{
		artEl.parentNode.removeChild( artEl );
	}
}

function vuoMusicRenderList()
{
	var lc = vuoEl( 'vuo_mp_listcount' );
	if ( lc ) lc.textContent = vuoMusic.tracks.length || '';
	var list = vuoEl( 'vuo_mp_list' );
	if ( !list ) return;
	var ft = document.querySelector( '#vuo_music_panel .vuo-mp-foot' );
	if ( ft ) ft.classList.toggle( 'vuo-mp-nofoot', !vuoMusic.tracks.length );
	if ( !vuoMusic.tracks.length )
	{
		list.innerHTML = '<div class="vuo-mp-empty">' + vuoT( 'no_tracks' ) +
			'<br><span class="vuo-mp-folder" title="Click to copy the path from your Steam folder">' +
			vuoT( 'drop_audio' ).replace( '{fmt}', '<b>.mp3 / .ogg / .wav / .flac</b>' ) +
			'<br><b>garrysmod/sound/vuo_music/</b></span><br><span class="vuo-mp-msg"></span></div>';

		var ec = list.querySelector( '.vuo-mp-empty .vuo-mp-folder' );
		if ( ec )
			ec.addEventListener( 'click', function()
			{
				vuoCopyPath( [ 'sound', 'vuo_music' ], list.querySelector( '.vuo-mp-empty .vuo-mp-msg' ) );
			} );

		return;
	}

	var f = vuoMusic.filter || '', h = '', any = false;
	for ( var i = 0; i < vuoMusic.tracks.length; i++ )
	{
		var nm = vuoMusic.tracks[i].name, md = vuoMusic.meta[ vuoMusic.tracks[i].url ] || {}, sp = vuoSplitName( nm );
		var rTitle = md.title || sp.title, rArtist = md.artist || sp.artist;
		if ( f && ( nm + ' ' + rArtist + ' ' + rTitle ).toLowerCase().indexOf( f ) < 0 ) continue;
		any = true;
		var off = vuoIsDisabled( i ), dur = vuoMusic.durations[ vuoMusic.tracks[i].url ];
		h += '<div class="vuo-mp-item' + ( i === vuoMusic.idx ? ' vuo-active' : '' ) + ( off ? ' vuo-off' : '' ) + '" data-i="' + i + '">' +
			'<span class="vuo-mp-num"><span class="vuo-mp-numtxt">' + ( i + 1 ) +
				'</span><span class="vuo-mp-roweq"><i></i><i></i><i></i></span></span>' +
			'<span class="vuo-mp-meta"><span class="vuo-mp-name">' + vuoEsc( rTitle ) + '</span>' +
				( rArtist ? ( '<span class="vuo-mp-artist">' + vuoEsc( rArtist ) + '</span>' ) : '' ) + '</span>' +
			'<span class="vuo-mp-dur" data-i="' + i + '">' + ( ( dur > 0 ) ? vuoFmt( dur ) : '' ) + '</span>' +
			'<span class="vuo-mp-en' + ( off ? '' : ' on' ) + '" data-i="' + i + '"></span>' +
			'</div>';
	}

	if ( !any ) h = '<div class="vuo-mp-empty">' + vuoT( 'no_match' ) + '</div>';
	list.innerHTML = h;
	var it = list.querySelectorAll( '.vuo-mp-item' );
	for ( var j = 0; j < it.length; j++ )
	{
		it[j].addEventListener( 'click', function()
		{
			vuoMusicLoad( parseInt( this.getAttribute( 'data-i' ), 10 ), true );
		} );
	}

	var en = list.querySelectorAll( '.vuo-mp-en' );
	for ( var k = 0; k < en.length; k++ )
	{
		en[k].addEventListener( 'click', function( e )
		{
			e.stopPropagation();
			vuoMusicToggleTrack( parseInt( this.getAttribute( 'data-i' ), 10 ) );
		} );
	}
}

function vuoMusicLoad( i, play )
{
	if ( i < 0 || i >= vuoMusic.tracks.length ) return;
	vuoMusicFadeStop();
	vuoCancelCrossfade();
	vuoMusic.idx = i;
	vuoSetNowText( vuoMusic.tracks[i].name );
	vuoMusicResetArt();
	vuoMusicRenderList();
	var slot = vuoMusic.ai, a = vuoMusic.audio, url = vuoMusic.tracks[i].url, tok = ( ++vuoMusic.loadTok ), done = false;
	try { a.volume = vuoMusic.vol; } catch ( e ) {}
	if ( vuoMusic.blobUrls[slot] )
	{
		try { URL.revokeObjectURL( vuoMusic.blobUrls[slot] ); } catch ( e ) {}
		vuoMusic.blobUrls[slot] = null;
	}

	function go( src )
	{
		if ( tok !== vuoMusic.loadTok ) return;
		a.src = src;
		if ( play )
		{
			var pr = a.play();
			if ( pr && pr.catch ) pr.catch ( function() {} );
		}
	}

	try
	{
		var xhr = new XMLHttpRequest();
		xhr.open( 'GET', url, true );
		xhr.responseType = 'blob';
		xhr.onload = function()
		{
			if ( done || tok !== vuoMusic.loadTok ) return;
			done = true;
			if ( ( xhr.status === 200 || xhr.status === 0 ) && xhr.response && xhr.response.size > 0 )
			{
				try
				{
					vuoMusic.blobUrls[slot] = URL.createObjectURL( xhr.response );
					go( vuoMusic.blobUrls[slot] );
				}
				catch ( e )
				{
					go( url );
				}

				vuoSetArtFromBlob( xhr.response, tok );
			}
			else
			{
				go( url );
			}
		};

		xhr.onerror = function()
		{
			if ( done || tok !== vuoMusic.loadTok ) return;
			done = true;
			go( url );
		};

		xhr.send();
	}
	catch ( e )
	{
		go( url );
	}
}

function vuoMusicResetArt()
{
	if ( vuoMusic.artUrl )
	{
		try { URL.revokeObjectURL( vuoMusic.artUrl ); } catch ( e ) {}
		vuoMusic.artUrl = null;
	}

	var el = vuoEl( 'vuo_mp_art' );
	if ( el )
	{
		el.classList.remove( 'has-art' );
		el.style.backgroundImage = '';
	}

	vuoNpRefresh();
}

function vuoSetArtFromBlob( blob, tok )
{
	try
	{
		var fr = new FileReader();
		fr.onload = function()
		{
			if ( tok !== vuoMusic.loadTok ) return;
			var arr;
			try
			{
				arr = new Uint8Array( fr.result );
			}
			catch ( e )
			{
				return;
			}

			try
			{
				var tg = vuoParseTags( arr );
				var t = vuoMusic.tracks[ vuoMusic.idx ];
				if ( tg && t && ( tg.artist || tg.title || tg.year || tg.album ) )
				{
					vuoMusic.meta[ t.url ] = tg;
					vuoUpdateRowMeta( vuoMusic.idx );
				}
			}
			catch ( e ) {}

			var u = null;
			try
			{
				u = vuoParseArt( arr );
			}
			catch ( e )
			{
				u = null;
			}

			if ( u )
			{
				var el = vuoEl( 'vuo_mp_art' );
				if ( el )
				{
					vuoMusic.artUrl = u;
					el.style.backgroundImage = 'url("' + u + '")';
					el.classList.add( 'has-art' );
				}
				else
				{
					try { URL.revokeObjectURL( u ); } catch ( e ) {}
				}
			}

			vuoNpRefresh();
		};

		fr.readAsArrayBuffer( blob );
	}
	catch ( e ) {}
}

function vuoParseID3Art( b )
{
	if ( b.length < 10 || b[0] !== 0x49 || b[1] !== 0x44 || b[2] !== 0x33 ) return null;
	var ver = b[3];
	var tagSize = ( b[6] << 21 ) | ( b[7] << 14 ) | ( b[8] << 7 ) | b[9];
	var end = Math.min( 10 + tagSize, b.length ), pos = 10;
	while ( pos + 10 <= end )
	{
		var id = String.fromCharCode( b[pos], b[ pos + 1 ], b[ pos + 2 ], b[ pos + 3 ] );
		var fs = ( ver === 4 )
			? ( ( b[ pos + 4 ] << 21 ) | ( b[ pos + 5 ] << 14 ) | ( b[ pos + 6 ] << 7 ) | b[ pos + 7 ] )
			: ( ( b[ pos + 4 ] << 24 ) | ( b[ pos + 5 ] << 16 ) | ( b[ pos + 6 ] << 8 ) | b[ pos + 7 ] );
		if ( fs <= 0 ) break;
		if ( id === 'APIC' )
		{
			var p = pos + 10, enc = b[p];
			p++;
			var ms = p;
			while ( p < b.length && b[p] !== 0 ) p++;
			var mime = '';
			for ( var m = ms; m < p; m++ ) mime += String.fromCharCode( b[m] );
			p++;
			p++;
			if ( enc === 1 || enc === 2 )
			{
				while ( p + 1 < b.length && !( b[p] === 0 && b[ p + 1 ] === 0 ) ) p += 2;
				p += 2;
			}
			else
			{
				while ( p < b.length && b[p] !== 0 ) p++;
				p++;
			}

			var imgEnd = pos + 10 + fs;
			if ( imgEnd > b.length ) imgEnd = b.length;
			if ( imgEnd > p )
				return URL.createObjectURL( new Blob( [ b.subarray( p, imgEnd ) ], { type: mime || 'image/jpeg' } ) );
			return null;
		}

		pos += 10 + fs;
	}

	return null;
}

function vuoParseArt( b )
{
	if ( b.length < 12 ) return null;
	if ( b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33 ) return vuoParseID3Art( b );
	if ( b[0] === 0x66 && b[1] === 0x4C && b[2] === 0x61 && b[3] === 0x43 ) return vuoParseFlacArt( b );
	if ( b[0] === 0x4F && b[1] === 0x67 && b[2] === 0x67 && b[3] === 0x53 ) return vuoParseOggArt( b );
	return vuoParseID3Art( b );
}

function vuoU32BE( b, p )
{
	return ( ( b[p] << 24 ) | ( b[ p + 1 ] << 16 ) | ( b[ p + 2 ] << 8 ) | b[ p + 3 ] ) >>> 0;
}

function vuoParseFlacPicture( d )
{
	if ( d.length < 32 ) return null;
	var p = 4;
	var mimeLen = vuoU32BE( d, p );
	p += 4;
	if ( mimeLen > 4096 || p + mimeLen + 4 > d.length ) return null;
	var mime = '';
	for ( var i = 0; i < mimeLen; i++ ) mime += String.fromCharCode( d[ p + i ] );
	p += mimeLen;
	var descLen = vuoU32BE( d, p );
	p += 4;
	if ( descLen > 1000000 || p + descLen + 20 > d.length ) return null;
	p += descLen;
	p += 16;
	var dataLen = vuoU32BE( d, p );
	p += 4;
	if ( dataLen <= 0 || p + dataLen > d.length ) dataLen = d.length - p;
	if ( dataLen <= 0 ) return null;
	return URL.createObjectURL( new Blob( [ d.subarray( p, p + dataLen ) ], { type: mime || 'image/jpeg' } ) );
}

function vuoB64ToBytes( s )
{
	try
	{
		var bin = atob( s ), u = new Uint8Array( bin.length );
		for ( var i = 0; i < bin.length; i++ ) u[i] = bin.charCodeAt( i );
		return u;
	}
	catch ( e )
	{
		return null;
	}
}

function vuoIsB64( c )
{
	return ( c >= 65 && c <= 90 ) || ( c >= 97 && c <= 122 ) || ( c >= 48 && c <= 57 ) || c === 43 || c === 47 || c === 61;
}

function vuoIndexOfAscii( buf, str, from )
{
	var n = buf.length, m = str.length, c0 = str.charCodeAt( 0 );
	for ( var i = ( from || 0 ); i + m <= n; i++ )
	{
		if ( buf[i] !== c0 ) continue;
		var ok = true;
		for ( var j = 1; j < m; j++ )
		{
			if ( buf[ i + j ] !== str.charCodeAt( j ) )
			{
				ok = false;
				break;
			}
		}

		if ( ok ) return i;
	}

	return -1;
}

function vuoFindMetaBlockPicture( buf )
{
	var key = 'METADATA_BLOCK_PICTURE', ki = vuoIndexOfAscii( buf, key, 0 );
	if ( ki < 4 ) return null;
	var head = key.length + 1;
	var commentLen = ( buf[ ki - 4 ] ) | ( buf[ ki - 3 ] << 8 ) | ( buf[ ki - 2 ] << 16 ) | ( buf[ ki - 1 ] << 24 );
	if ( commentLen <= head || ki + commentLen > buf.length )
	{
		commentLen = head;
		var q = ki + head;
		while ( q < buf.length && vuoIsB64( buf[q] ) )
		{
			q++;
			commentLen++;
		}
	}

	var start = ki + head, b64len = commentLen - head;
	if ( start + b64len > buf.length ) b64len = buf.length - start;
	if ( b64len <= 0 ) return null;
	var s = '';
	for ( var i = 0; i < b64len; i++ ) s += String.fromCharCode( buf[ start + i ] );
	var pic = vuoB64ToBytes( s );
	return pic ? vuoParseFlacPicture( pic ) : null;
}

function vuoParseFlacArt( b )
{
	var pos = 4;
	while ( pos + 4 <= b.length )
	{
		var hdr = b[pos], isLast = ( hdr & 0x80 ) !== 0, type = hdr & 0x7F;
		var len = ( b[ pos + 1 ] << 16 ) | ( b[ pos + 2 ] << 8 ) | b[ pos + 3 ], dStart = pos + 4;
		if ( dStart + len > b.length ) len = b.length - dStart;
		if ( type === 6 )
		{
			var u = vuoParseFlacPicture( b.subarray( dStart, dStart + len ) );
			if ( u ) return u;
		}
		else if ( type === 4 )
		{
			var u2 = vuoFindMetaBlockPicture( b.subarray( dStart, dStart + len ) );
			if ( u2 ) return u2;
		}

		if ( isLast ) break;
		pos = dStart + len;
	}

	return null;
}

function vuoParseOggArt( b )
{
	var pos = 0, n = b.length, parts = [], total = 0, LIMIT = 4 * 1024 * 1024;
	while ( pos + 27 <= n && total < LIMIT )
	{
		if ( !( b[pos] === 0x4F && b[ pos + 1 ] === 0x67 && b[ pos + 2 ] === 0x67 && b[ pos + 3 ] === 0x53 ) ) break;
		var segCount = b[ pos + 26 ], stStart = pos + 27;
		if ( stStart + segCount > n ) break;
		var dataLen = 0;
		for ( var i = 0; i < segCount; i++ ) dataLen += b[ stStart + i ];
		var dStart = stStart + segCount;
		if ( dStart + dataLen > n ) dataLen = n - dStart;
		parts.push( b.subarray( dStart, dStart + dataLen ) );
		total += dataLen;
		pos = dStart + dataLen;
	}

	var merged = new Uint8Array( total ), off = 0;
	for ( var j = 0; j < parts.length; j++ )
	{
		merged.set( parts[j], off );
		off += parts[j].length;
	}

	return vuoFindMetaBlockPicture( merged );
}

function vuoParseTags( b )
{
	var out = { artist: '', title: '', album: '', year: '' };
	if ( !b || b.length < 12 ) return out;
	if ( b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33 ) vuoParseID3Tags( b, out );
	else if ( b[0] === 0x66 && b[1] === 0x4C && b[2] === 0x61 && b[3] === 0x43 )
		vuoParseVorbisTags( vuoFlacCommentBlock( b ), out );
	else if ( b[0] === 0x4F && b[1] === 0x67 && b[2] === 0x67 && b[3] === 0x53 )
		vuoParseVorbisTags( vuoDePageOggBytes( b ), out );

	return out;
}

function vuoReadID3Text( b, p, len )
{
	if ( len < 2 ) return '';
	var enc = b[p], i = p + 1, endp = p + len, s = '';
	if ( enc === 1 || enc === 2 )
	{
		var le = true;
		if ( enc === 1 && i + 1 < endp && b[i] === 0xFF && b[ i + 1 ] === 0xFE )
		{
			le = true;
			i += 2;
		}
		else if ( enc === 1 && i + 1 < endp && b[i] === 0xFE && b[ i + 1 ] === 0xFF )
		{
			le = false;
			i += 2;
		}
		else if ( enc === 2 )
		{
			le = false;
		}

		for (; i + 1 < endp; i += 2 )
		{
			var c = le ? ( b[i] | ( b[ i + 1 ] << 8 ) ) : ( ( b[i] << 8 ) | b[ i + 1 ] );
			if ( c === 0 ) break;
			s += String.fromCharCode( c );
		}
	}
	else
	{
		var arr = [];
		for ( var k = i; k < endp; k++ )
		{
			if ( b[k] === 0 ) break;
			arr.push( b[k] );
		}

		s = String.fromCharCode.apply( null, arr );
		if ( enc === 3 )
		{
			try { s = decodeURIComponent( escape( s ) ); } catch ( e ) {}
		}
	}

	return s.replace( / +$/, '' ).trim();
}

function vuoParseID3Tags( b, out )
{
	var ver = b[3], tagSize = ( b[6] << 21 ) | ( b[7] << 14 ) | ( b[8] << 7 ) | b[9], end = Math.min( 10 + tagSize, b.length ), pos = 10;
	while ( pos + 10 <= end )
	{
		var id = String.fromCharCode( b[pos], b[ pos + 1 ], b[ pos + 2 ], b[ pos + 3 ] );
		var fs = ( ver === 4 ) ? ( ( b[ pos + 4 ] << 21 ) | ( b[ pos + 5 ] << 14 ) | ( b[ pos + 6 ] << 7 ) | b[ pos + 7 ] ) : ( ( b[ pos + 4 ] << 24 ) | ( b[ pos + 5 ] << 16 ) | ( b[ pos + 6 ] << 8 ) | b[ pos + 7 ] );
		if ( fs <= 0 ) break;
		if ( id === 'TPE1' && !out.artist ) out.artist = vuoReadID3Text( b, pos + 10, fs );
		else if ( id === 'TIT2' && !out.title ) out.title = vuoReadID3Text( b, pos + 10, fs );
		else if ( id === 'TALB' && !out.album ) out.album = vuoReadID3Text( b, pos + 10, fs );
		else if ( ( id === 'TYER' || id === 'TDRC' || id === 'TDAT' ) && !out.year )
		{
			var y = vuoReadID3Text( b, pos + 10, fs ), ym = y.match( /\d{4}/ );
			if ( ym ) out.year = ym[0];
		}

		pos += 10 + fs;
	}
}

function vuoFlacCommentBlock( b )
{
	var pos = 4;
	while ( pos + 4 <= b.length )
	{
		var hdr = b[pos], isLast = ( hdr & 0x80 ) !== 0, type = hdr & 0x7F, len = ( b[ pos + 1 ] << 16 ) | ( b[ pos + 2 ] << 8 ) | b[ pos + 3 ],
			ds = pos + 4;
		if ( ds + len > b.length ) len = b.length - ds;
		if ( type === 4 ) return b.subarray( ds, ds + len );
		if ( isLast ) break;
		pos = ds + len;
	}

	return new Uint8Array( 0 );
}

function vuoDePageOggBytes( b )
{
	var pos = 0, n = b.length, parts = [], total = 0, LIMIT = 4 * 1024 * 1024;
	while ( pos + 27 <= n && total < LIMIT )
	{
		if ( !( b[pos] === 0x4F && b[ pos + 1 ] === 0x67 && b[ pos + 2 ] === 0x67 && b[ pos + 3 ] === 0x53 ) ) break;
		var segCount = b[ pos + 26 ], stStart = pos + 27;
		if ( stStart + segCount > n ) break;
		var dataLen = 0;
		for ( var i = 0; i < segCount; i++ ) dataLen += b[ stStart + i ];
		var dStart = stStart + segCount;
		if ( dStart + dataLen > n ) dataLen = n - dStart;
		parts.push( b.subarray( dStart, dStart + dataLen ) );
		total += dataLen;
		pos = dStart + dataLen;
	}

	var merged = new Uint8Array( total ), off = 0;
	for ( var j = 0; j < parts.length; j++ )
	{
		merged.set( parts[j], off );
		off += parts[j].length;
	}

	return merged;
}

function vuoParseVorbisTags( buf, out )
{
	if ( !buf || buf.length < 8 ) return;
	var start = 0, vi = vuoIndexOfAscii( buf, 'vorbis', 0 );
	while ( vi >= 1 && buf[ vi - 1 ] !== 0x03 ) vi = vuoIndexOfAscii( buf, 'vorbis', vi + 1 );
	if ( vi >= 1 ) start = vi + 6;
	else
	{
		var oi = vuoIndexOfAscii( buf, 'OpusTags', 0 );
		if ( oi >= 0 ) start = oi + 8;
	}

	var p = start, n = buf.length;
	function u32()
	{
		if ( p + 4 > n ) return -1;
		var v = ( buf[p] | ( buf[ p + 1 ] << 8 ) | ( buf[ p + 2 ] << 16 ) | ( buf[ p + 3 ] << 24 ) ) >>> 0;
		p += 4;
		return v;
	}

	var vlen = u32();
	if ( vlen < 0 ) return;
	p += vlen;
	var count = u32();
	if ( count < 0 ) return;
	for ( var i = 0; i < count && p + 4 <= n; i++ )
	{
		var clen = u32();
		if ( clen < 0 || p + clen > n ) break;
		var s = '';
		for ( var j = 0; j < clen; j++ ) s += String.fromCharCode( buf[ p + j ] );
		p += clen;
		var eq = s.indexOf( '=' );
		if ( eq < 0 ) continue;
		var k = s.slice( 0, eq ).toUpperCase(), v = s.slice( eq + 1 );
		try { v = decodeURIComponent( escape( v ) ); } catch ( e ) {}
		if ( k === 'ARTIST' && !out.artist ) out.artist = v;
		else if ( k === 'TITLE' && !out.title ) out.title = v;
		else if ( k === 'ALBUM' && !out.album ) out.album = v;
		else if ( ( k === 'DATE' || k === 'YEAR' ) && !out.year )
		{
			var ym = v.match( /\d{4}/ );
			out.year = ym ? ym[0] : v;
		}
	}
}

function vuoMusicPlayPause()
{
	vuoMusic.resumeAfter = false;
	vuoMusicFadeStop();
	if ( vuoMusic.idx < 0 && vuoMusic.tracks.length )
	{
		vuoMusicLoad( 0, true );
		return;
	}

	if ( vuoMusic.audio.paused ) vuoMusic.audio.play();
	else vuoMusic.audio.pause();
}

function vuoMusicPrev()
{
	var n = vuoMusic.tracks.length;
	if ( !n || vuoEnabledCount() === 0 ) return;
	var p = vuoMusic.idx, g = 0;
	do
	{
		p = p - 1;
		if ( p < 0 ) p = n - 1;
		g++;
	}
	while ( vuoIsDisabled( p ) && g <= n );

	vuoMusicLoad( p, true );
}

function vuoComputeNextIndex( auto )
{
	var n = vuoMusic.tracks.length;
	if ( !n || vuoEnabledCount() === 0 ) return -1;
	if ( vuoMusic.shuffle )
	{
		var pool = [];
		for ( var i = 0; i < n; i++ )
		{
			if ( i !== vuoMusic.idx && !vuoIsDisabled( i ) ) pool.push( i );
		}

		return pool.length ? pool[ Math.floor( Math.random() * pool.length ) ] : ( vuoIsDisabled( vuoMusic.idx ) ? -1 : vuoMusic.idx );
	}

	var nx = vuoMusic.idx, g = 0;
	do
	{
		nx = nx + 1;
		if ( nx >= n )
		{
			if ( auto && vuoMusic.repeat === 'off' ) return -1;
			nx = 0;
		}

		g++;
	}
	while ( vuoIsDisabled( nx ) && g <= n );

	return nx;
}

function vuoMusicNext( auto )
{
	if ( !vuoMusic.tracks.length ) return;
	if ( auto && vuoMusic.repeat === 'one' )
	{
		vuoMusicLoad( vuoMusic.idx, true );
		return;
	}

	var nx = vuoComputeNextIndex( auto );
	if ( nx < 0 )
	{
		if ( vuoMusic.audio ) vuoMusic.audio.pause();
		return;
	}

	vuoMusicLoad( nx, true );
}

function vuoFetchBlob( url, cb )
{
	try
	{
		var xhr = new XMLHttpRequest();
		xhr.open( 'GET', url, true );
		xhr.responseType = 'blob';
		var done = false;
		xhr.onload = function()
		{
			if ( done ) return;
			done = true;
			if ( ( xhr.status === 200 || xhr.status === 0 ) && xhr.response && xhr.response.size > 0 )
			{
				try
				{
					cb( URL.createObjectURL( xhr.response ), xhr.response );
				}
				catch ( e )
				{
					cb( url, null );
				}
			}
			else cb( url, null );
		};

		xhr.onerror = function()
		{
			if ( done ) return;
			done = true;
			cb( url, null );
		};

		xhr.send();
	}
	catch ( e )
	{
		cb( url, null );
	}
}

function vuoMaybeCrossfade( a )
{
	if ( !vuoCfg.crossfade || vuoMusic.xfArmed || vuoMusic.xfActive ) return;
	if ( vuoMusic.repeat === 'one' ) return;
	var XF = vuoCfg.crossfade;
	if ( !a.duration || !isFinite( a.duration ) || a.duration < XF * 2 ) return;
	if ( a.currentTime < a.duration - XF ) return;
	var nx = vuoComputeNextIndex( true );
	if ( nx < 0 ) return;
	vuoMusic.xfArmed = true;
	vuoStartCrossfade( nx, XF );
}

function vuoStartCrossfade( nx, XF )
{
	var slot = 1 - vuoMusic.ai, idle = vuoMusic.players[slot], url = vuoMusic.tracks[nx].url, tok = ( ++vuoMusic.xfTok );
	if ( vuoMusic.blobUrls[slot] )
	{
		try { URL.revokeObjectURL( vuoMusic.blobUrls[slot] ); } catch ( e ) {}
		vuoMusic.blobUrls[slot] = null;
	}

	vuoFetchBlob( url, function( src, blob )
	{
		if ( tok !== vuoMusic.xfTok || !vuoMusic.xfArmed ) return;
		vuoMusic.blobUrls[slot] = src;
		try
		{
			idle.src = src;
			idle.volume = 0;
			var pr = idle.play();
			if ( pr && pr.catch ) pr.catch ( function() {} );
		}
		catch ( e ) {}

		vuoMusic.xfNext = nx;
		vuoMusic.xfBlob = blob;
		var active = vuoMusic.audio, steps = Math.max( 12, Math.round( XF * 15 ) ), step = 0, startVol = vuoMusic.vol;
		vuoMusic.xfActive = true;
		vuoMusic.xfTimer = setInterval( function()
		{
			if ( tok !== vuoMusic.xfTok )
			{
				clearInterval( vuoMusic.xfTimer );
				vuoMusic.xfTimer = null;
				return;
			}

			step++;
			var t = step / steps;
			try { active.volume = Math.max( 0, startVol * ( 1 - t ) ); } catch ( e ) {}
			try { idle.volume = Math.min( startVol, startVol * t ); } catch ( e ) {}
			if ( step >= steps )
			{
				clearInterval( vuoMusic.xfTimer );
				vuoMusic.xfTimer = null;
				try { active.pause(); } catch ( e ) {}
				var oldSlot = vuoMusic.ai;
				if ( vuoMusic.blobUrls[oldSlot] )
				{
					try { URL.revokeObjectURL( vuoMusic.blobUrls[oldSlot] ); } catch ( e ) {}
					vuoMusic.blobUrls[oldSlot] = null;
				}

				vuoMusic.ai = slot;
				vuoMusic.audio = idle;
				try { idle.volume = vuoMusic.vol; } catch ( e ) {}
				vuoMusic.xfActive = false;
				vuoMusic.xfArmed = false;
				vuoMusic.idx = vuoMusic.xfNext;
				vuoSetNowText( vuoMusic.tracks[ vuoMusic.idx ].name );
				vuoMusicResetArt();
				if ( vuoMusic.xfBlob ) vuoSetArtFromBlob( vuoMusic.xfBlob, ++vuoMusic.loadTok );
				vuoMusicRenderList();
				if ( vuoMusic.panel ) vuoMusic.panel.classList.add( 'vuo-playing' );
				vuoToastNew();
			}
		}, XF * 1000 / steps );
	} );
}

function vuoCancelCrossfade()
{
	vuoMusic.xfTok = ( vuoMusic.xfTok || 0 ) + 1;
	if ( vuoMusic.xfTimer )
	{
		clearInterval( vuoMusic.xfTimer );
		vuoMusic.xfTimer = null;
	}

	if ( vuoMusic.xfActive )
	{
		var idleSlot = 1 - vuoMusic.ai, idle = vuoMusic.players[idleSlot];
		try { idle.pause(); } catch ( e ) {}
		if ( vuoMusic.blobUrls[idleSlot] )
		{
			try { URL.revokeObjectURL( vuoMusic.blobUrls[idleSlot] ); } catch ( e ) {}
			vuoMusic.blobUrls[idleSlot] = null;
		}

		try { vuoMusic.audio.volume = vuoMusic.vol; } catch ( e ) {}
	}

	vuoMusic.xfActive = false;
	vuoMusic.xfArmed = false;
}

function vuoMpTipText( el )
{
	var k = el.getAttribute( 'data-tip' );
	if ( k === 'repeat' )
		return vuoT( 'repeat' ) + ' - ' +
			( vuoMusic.repeat === 'one' ? vuoT( 'rep_one' ) : ( vuoMusic.repeat === 'all' ? vuoT( 'rep_all' ) : vuoT( 'rep_off' ) ) );
	return vuoT( k );
}

function vuoMusicSyncState()
{
	var sh = vuoEl( 'vuo_mp_shuffle' );
	if ( sh ) sh.classList.toggle( 'on', !!vuoMusic.shuffle );
	var rp = vuoEl( 'vuo_mp_repeat' );
	if ( rp )
	{
		rp.classList.toggle( 'on', vuoMusic.repeat !== 'off' );
		rp.classList.toggle( 'vuo-rep-one', vuoMusic.repeat === 'one' );
	}

	var cf = vuoEl( 'vuo_mp_crossfade' );
	if ( cf ) cf.classList.toggle( 'on', vuoCfg.crossfade > 0 );
	var rt = vuoMusic.panel && vuoMusic.panel.querySelector( '.vuo-mp-right' );
	if ( rt ) rt.classList.toggle( 'vuo-list-shut', !!vuoCfg.mpListShut );
	var tp = vuoEl( 'vuo_mp_tip' );
	if ( tp && tp._el ) tp.textContent = vuoMpTipText( tp._el );
	vuoNpRefresh();
}

function vuoMusicToggleShuffle()
{
	vuoMusic.shuffle = !vuoMusic.shuffle;
	vuoCfg.shuffle = vuoMusic.shuffle;
	vuoMusicSyncState();
	vuoSaveCfg();
	vuoUiPlay( vuoMusic.shuffle ? 'accept' : 'back' );
}

function vuoMusicCycleRepeat()
{
	vuoMusic.repeat = vuoMusic.repeat === 'off' ? 'all' : ( vuoMusic.repeat === 'all' ? 'one' : 'off' );
	vuoCfg.repeat = vuoMusic.repeat;
	vuoMusicSyncState();
	vuoSaveCfg();
	vuoUiPlay( vuoMusic.repeat === 'off' ? 'back' : 'accept' );
}

function vuoMusicToggleAutoplay()
{
	vuoCfg.autoplay = !vuoCfg.autoplay;
	vuoMusicSyncState();
	vuoStSync();
	vuoSaveCfg();
	vuoUiPlay( vuoCfg.autoplay ? 'accept' : 'back' );
}

function vuoMusicToggleCrossfade()
{
	vuoCfg.crossfade = vuoCfg.crossfade > 0 ? 0 : 6;
	if ( !vuoCfg.crossfade ) vuoCancelCrossfade();
	vuoMusicSyncState();
	vuoSaveCfg();
	vuoUiPlay( vuoCfg.crossfade > 0 ? 'accept' : 'back' );
}

function vuoMusicFadeStop()
{
	if ( !vuoMusic.fadeTimer ) return;
	clearInterval( vuoMusic.fadeTimer );
	vuoMusic.fadeTimer = null;
	if ( !vuoMusic.xfActive )
	{
		try { vuoMusic.audio.volume = vuoMusic.vol; } catch ( e ) {}
	}
}

function vuoMusicFadeIn( a )
{
	vuoMusicFadeStop();
	try { a.volume = 0; } catch ( e ) {}
	var step = 0, steps = 40, wait = 0;
	vuoMusic.fadeTimer = setInterval( function()
	{
		if ( a !== vuoMusic.audio || vuoMusic.xfActive )
		{
			clearInterval( vuoMusic.fadeTimer );
			vuoMusic.fadeTimer = null;
			return;
		}

		if ( a.paused )
		{
			if ( ++wait > 200 ) vuoMusicFadeStop();
			return;
		}

		step++;
		var t = step / steps;
		try { a.volume = vuoMusic.vol * t * t * ( 3 - 2 * t ); } catch ( e ) {}
		if ( step >= steps ) vuoMusicFadeStop();
	}, 50 );
}

function vuoStopForGame()
{
	if ( !vuoCfg.stopOnJoin ) return;
	if ( vuoMusic.awayResume )
	{
		vuoMusic.awayResume = false;
		vuoMusic.resumeAfter = true;
	}

	for ( var p = 0; p < vuoMusic.players.length; p++ )
	{
		if ( !vuoMusic.players[p].paused )
		{
			vuoMusic.resumeAfter = true;
			break;
		}
	}

	vuoMusicFadeStop();
	vuoCancelCrossfade();
	for ( var i = 0; i < vuoMusic.players.length; i++ )
	{
		try { vuoMusic.players[i].pause(); } catch ( e ) {}
	}
}

window.vuoStopForGame = vuoStopForGame;

function vuoGameState( loading, ingame )
{
	vuoUpd.ingame = !!( loading || ingame );
	if ( loading || ingame )
	{
		vuoStopForGame();
		return;
	}

	if ( !vuoMusic.resumeAfter ) return;
	vuoMusic.resumeAfter = false;
	if ( vuoMusic.away )
	{
		vuoMusic.awayResume = true;
		return;
	}

	vuoMusicResume();
}

window.vuoGameState = vuoGameState;

function vuoMusicResume()
{
	if ( !vuoCfg.music || !vuoMusic.audio || !vuoMusic.audio.src ) return;
	vuoMusicFadeIn( vuoMusic.audio );
	try
	{
		var pr = vuoMusic.audio.play();
		if ( pr && pr.catch ) pr.catch ( function() {} );
	}
	catch ( e ) {}
}

window.vuoMusicAway = function( on )
{
	vuoMusic.away = !!on;
	if ( !on )
	{
		if ( !vuoMusic.awayResume ) return;
		vuoMusic.awayResume = false;
		vuoMusicResume();
		return;
	}

	if ( !vuoMusic.players.some( function( a ) { return !a.paused; } ) ) return;
	vuoMusic.awayResume = true;
	vuoMusicFadeStop();
	vuoCancelCrossfade();
	for ( var i = 0; i < vuoMusic.players.length; i++ )
	{
		try { vuoMusic.players[i].pause(); } catch ( e ) {}
	}
};

function vuoMusicYouTube()
{
	if ( vuoMusic.idx < 0 || !vuoMusic.tracks.length ) return;
	var m = vuoCurMeta(), q = ( ( m.artist ? ( m.artist + ' ' ) : '' ) + ( m.title || '' ) ).trim() || vuoMusic.tracks[ vuoMusic.idx ].name;
	var url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent( q );
	vuoOpenURL( url );
	vuoUiPlay( 'accept' );
}

window.vuoSetMusic = function( tracks )
{
	vuoMusic.tracks = tracks || [];
	if ( !vuoMusic.built ) vuoMusicBuild();
	vuoMusicRenderList();
};
