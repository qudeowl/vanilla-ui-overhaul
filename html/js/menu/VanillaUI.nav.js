( function()
{
	function patchJQuery()
	{
		if ( typeof $ === 'undefined' || !$.fn )
		{
			setTimeout( patchJQuery, 200 );
			return;
		}

		if ( $.fn._vuoFadePatched ) return;
		$.fn._vuoFadePatched = true;

		var _toggle = $.fn.toggle;
		var _hide = $.fn.hide;

		function vuoFadeClose( el )
		{
			el.each( function()
			{
				var e = this;
				if ( e.classList.contains( 'vuo-pop-closing' ) ) return;
				e.classList.add( 'vuo-pop-closing' );
				if ( window.vuoBadgeFit ) window.vuoBadgeFit();
				clearTimeout( e._vuoCloseT );
				e._vuoCloseT = setTimeout( function()
				{
					e.classList.remove( 'vuo-pop-closing' );
					_hide.call( $( e ) );
				}, 150 );
			} );
		}

		function vuoCancelClose( e )
		{
			clearTimeout( e._vuoCloseT );
			e.classList.remove( 'vuo-pop-closing' );
		}

		function vuoPopDir( e )
		{
			var r = e.getBoundingClientRect();
			e.style.setProperty( '--vuo-pop-dy', ( ( r.top + r.bottom ) / 2 > ( window.innerHeight || 1080 ) / 2 ? 8 : -8 ) + 'px' );
		}

		$.fn.toggle = function()
		{
			if ( arguments.length === 0 && this.is( 'ul.popup' ) )
			{
				return this.each( function()
				{
					var el = $( this );
					if ( el.is( ':visible' ) && !this.classList.contains( 'vuo-pop-closing' ) )
					{
						vuoFadeClose( el );
					}
					else
					{
						vuoCancelClose( this );
						el.stop( true, true ).show();
						vuoPopDir( this );
						if ( window.vuoBadgeFit ) requestAnimationFrame( window.vuoBadgeFit );
					}
				} );
			}

			return _toggle.apply( this, arguments );
		};

		$.fn.hide = function()
		{
			if ( arguments.length === 0 && this.is( 'ul.popup' ) && this.is( ':visible' ) )
			{
				vuoFadeClose( this );
				return this;
			}

			return _hide.apply( this, arguments );
		};
	}

	patchJQuery();
} )();

( function()
{
	function wrapUpdateNewsList()
	{
		if ( typeof UpdateNewsList === 'undefined' )
		{
			setTimeout( wrapUpdateNewsList, 200 );
			return;
		}

		if ( UpdateNewsList._vuoWrapped ) return;
		var _orig = UpdateNewsList;
		UpdateNewsList = function( newslist, hide )
		{
			if ( typeof window.vuoUserHideNews === 'undefined' )
			{
				window.vuoUserHideNews = true;
			}

			_orig( newslist, window.vuoUserHideNews );
		};

		UpdateNewsList._vuoWrapped = true;
	}

	setTimeout( wrapUpdateNewsList, 100 );
} )();

function styleNewsItem( item )
{
	if ( item._vuoDone ) return;
	item._vuoDone = true;
	var span = item.querySelector( 'div > span' );
	if ( !span ) return;

	span.addEventListener( 'mouseenter', function()
	{
		vuoUiPlay( 'focus' );
	} );

	span.addEventListener( 'click', function()
	{
		vuoUiPlay( 'accept' );
	} );
}

function vuoNewsButtonSounds( news )
{
	var btns = news.querySelectorAll( '.news_buttons div' );
	for ( var i = 0; i < btns.length; i++ )
	{
		( function( b )
		{
			if ( b._vuoBtn ) return;
			b._vuoBtn = true;
			b.addEventListener( 'mouseenter', function() { vuoUiPlay( 'focus' ); } );
			b.addEventListener( 'click', function( e )
			{
				if ( e.isTrusted ) vuoUiPlay( b.getAttribute( 'ng-click' ) === 'ToggleNewsList()' ? 'back' : 'accept' );
			} );
		} )( btns[i] );
	}
}

var vuoNewsBtn = null;

var newsAutoPlay = {
	timer: null,
	paused: false,
	interval: 15000,
	start: function()
	{
		if ( this.timer ) return;
		var self = this;
		this.timer = setInterval( function()
		{
			if ( self.paused ) return;

			if ( !window.vuoNewsOpen ) return;

			var btns = document.querySelectorAll( '.news_buttons div[ng-repeat]' );
			if ( btns.length < 2 ) return;
			var cur = -1;
			for ( var i = 0; i < btns.length; i++ )
			{
				if ( btns[i].classList.contains( 'selected' ) )
				{
					cur = i;
					break;
				}
			}

			var next = ( cur + 1 ) % btns.length;
			btns[next].click();
		}, this.interval );
	}
};

document.addEventListener( 'mouseover', function( e )
{
	var news = document.querySelector( '.news' );
	if ( news && news.contains( e.target ) ) newsAutoPlay.paused = true;
} );

document.addEventListener( 'mouseout', function( e )
{
	var news = document.querySelector( '.news' );
	if ( news && news.contains( e.target ) ) newsAutoPlay.paused = false;
} );

function initNewsBtn()
{
	if ( vuoNewsBtn ) return;

	var newsDiv = document.querySelector( '.news' );
	if ( !newsDiv ) return;

	var btn = document.createElement( 'div' );
	btn.id = 'vuo_news_btn';
	vuoNewsBtn = btn;

	var vuoNewsI18n = {
		'en': 'News',
		'de': 'Neuigkeiten',
		'fr': 'Actualités',
		'es': 'Noticias',
		'es-es': 'Noticias',
		'pt': 'Notícias',
		'pt-br': 'Notícias',
		'pt-pt': 'Notícias',
		'it': 'Notizie',
		'nl': 'Nieuws',
		'pl': 'Aktualności',
		'ru': 'Новости',
		'uk': 'Новини',
		'cs': 'Novinky',
		'hu': 'Hírek',
		'ro': 'Știri',
		'tr': 'Haberler',
		'fi': 'Uutiset',
		'sv-se': 'Nyheter',
		'da': 'Nyheder',
		'no': 'Nyheter',
		'ko': '뉴스',
		'ja': 'ニュース',
		'zh-cn': '新闻',
		'zh-tw': '新聞',
		'th': 'ข่าวสาร',
		'bg': 'Новини',
		'el': 'Νέα',
		'he': 'חדשות',
		'lt': 'Naujienos',
		'et': 'Uudised',
		'hr': 'Vijesti',
		'sk': 'Správy',
		'vi': 'Tin tức'
	};

	function vuoGetNewsLabel()
	{
		var lang = ( typeof gScope !== 'undefined' && gScope ) ? gScope.Language : 'en';
		return vuoNewsI18n[lang] || vuoNewsI18n[ lang && lang.split( '-' )[0] ] || 'News';
	}

	var vuoNewsSpan = document.createElement( 'span' );
	vuoNewsSpan.className = 'vuo-navlabel';
	vuoNewsSpan.style.cssText = 'margin-left:7px;';
	vuoNewsSpan.textContent = vuoGetNewsLabel();
	btn.insertAdjacentHTML( 'beforeend', vuoIcon( 'news' ) );
	btn.appendChild( vuoNewsSpan );

	var isVanillaLayout = document.body.classList.contains( 'vuo-layout-vanilla' );

	btn._vuoVanilla = isVanillaLayout;
	btn.style.cssText = [
		'position:fixed',
		'top:5px',
		isVanillaLayout ? 'right:5px' : 'left:5px',
		'z-index:9999',
		'display:flex',
		'align-items:center',
		'box-sizing:border-box',
		'height:40px',
		'padding:0 10px 0 12px',
		'cursor:pointer',
		'white-space:nowrap',
		'user-select:none'
	].join( ';' );

	btn.className = 'vuo-corner-btn';

	btn.addEventListener( 'mouseenter', function()
	{
		vuoUiPlay( 'focus' );
	} );

	function vuoMainScope()
	{
		try
		{
			var el = document.querySelector( '[ng-controller="ControllerMain"]' );
			if ( el && typeof angular !== 'undefined' )
			{
				var s = angular.element( el ).scope();
				if ( s ) return s;
			}
		}
		catch ( e )
		{
			vuoWarn( 'finding the menu scope', e );
		}

		return ( typeof scope !== 'undefined' && scope ) ? scope : null;
	}

	btn.addEventListener( 'click', function()
	{
		var s = vuoMainScope();
		if ( s && s.ToggleNewsList )
		{
			s.ToggleNewsList();
			try
			{
				if ( !s.$$phase && !s.$root.$$phase ) s.$apply();
			}
			catch ( e )
			{
				vuoWarn( 'opening the news', e );
			}

			window.vuoUserHideNews = !!s.HideNews;
			window.vuoNewsOpen = !s.HideNews;
		}

		if ( window.vuoNewsOpen ) vuoCloseTopPanels( 'news' );
		vuoUiPlay( window.vuoNewsOpen ? 'accept' : 'back' );
	} );

	document.body.appendChild( btn );
	positionNewsBtn();

	var _lastState = null, vuoTickN = 0;
	window.vuoUiHidden = false;
	window.vuoSetUiShown = function( v )
	{
		window.vuoUiHidden = !v;
		vuoTickN = 0;
		vuoBgVideoTick();
	};

	setInterval( function()
	{
		vuoBgVideoTick();
		if ( vuoSt.open ) vuoVidThumbScan();
		if ( window.vuoUiHidden && ( ++vuoTickN % 10 ) !== 0 ) return;

		var hash = window.location.hash;
		var onMain = ( hash === '#/' || hash === '#' || hash === '' );
		var cin = vuoCinTick( onMain );
		vuoMnTick();
		vuoIdleTick( onMain );

		if ( typeof window.vuoNewsOpen === 'undefined' ) window.vuoNewsOpen = false;
		var sPin = vuoMainScope();
		if ( sPin && ( !!sPin.HideNews ) !== ( !window.vuoNewsOpen ) )
		{
			sPin.HideNews = !window.vuoNewsOpen;
			try
			{
				if ( !sPin.$$phase && !sPin.$root.$$phase ) sPin.$apply();
			}
			catch ( e )
			{
				vuoWarn( 'updating the news', e );
			}
		}

		var hidden = !window.vuoNewsOpen;
		btn.classList.toggle( 'vuo-btn-active', window.vuoNewsOpen && onMain );

		document.body.classList.toggle( 'vuo-news-open', window.vuoNewsOpen && onMain );
		if ( onMain )
		{
			var vuoNewsPanel = document.querySelector( '.news' );
			if ( vuoNewsPanel ) vuoPositionPanel( vuoNewsPanel, btn );
		}

		var langBtn = document.querySelector( '#NavBar .button[ng-click="ToggleLanguage()"]' );
		if ( langBtn )
		{
			langBtn.classList.add( 'vuo-corner-btn' );
			var lgSpan = langBtn.querySelector( 'span' );
			if ( lgSpan )
			{
				var lgCode = vuoNavLang();
				var lgName = vuoLangNames[lgCode] || lgCode.toUpperCase();
				if ( lgSpan.textContent !== lgName ) lgSpan.textContent = lgName;
				if ( langBtn._vuoFlag !== lgCode )
				{
					langBtn._vuoFlag = lgCode;
					var lgOld = langBtn.querySelector( ':scope > .vuo-flags' );
					if ( lgOld ) langBtn.removeChild( lgOld );
					var lgFl = vuoFlagsEl( lgCode );
					if ( lgFl ) langBtn.insertBefore( lgFl, langBtn.firstChild );
					langBtn.classList.toggle( 'vuo-lang-svg', !!lgFl );
					langBtn.classList.toggle( 'vuo-lang-dual', !!lgFl && lgFl.children.length > 1 );
				}
			}

			langBtn.style.whiteSpace = 'nowrap';

			langBtn.style.display = onMain ? 'inline-block' : 'none';
			var vanilla = btn._vuoVanilla;
			var bw = btn.offsetWidth || 0;

			var lx, lRight;
			if ( vanilla )
			{
				lRight = ( bw > 0 ? ( 5 + bw + VUO_NAV_GAP ) : 5 );
			}
			else
			{
				lx = ( bw > 0 ? ( 5 + bw + VUO_NAV_GAP ) : 5 );
			}

			langBtn.style.position = 'fixed';
			langBtn.style.top = '5px';
			if ( cin && cin.lang != null )
			{
				langBtn.style.left = cin.lang + 'px';
				langBtn.style.right = 'auto';
			}
			else if ( vanilla )
			{
				langBtn.style.right = lRight + 'px';
				langBtn.style.left = 'auto';
			}
			else
			{
				langBtn.style.left = lx + 'px';
				langBtn.style.right = 'auto';
			}

			langBtn.style.margin = '0';
			langBtn.style.zIndex = '1001';
			var ll = document.querySelector( 'ul.language_list' );
			var llOpen = false;
			if ( ll )
			{
				ll.style.position = 'fixed';
				ll.style.top = '50px';
				ll.style.bottom = 'auto';
				if ( cin && cin.lang != null )
				{
					ll.style.left = cin.lang + 'px';
					ll.style.right = 'auto';
				}
				else if ( vanilla )
				{
					ll.style.right = lRight + 'px';
					ll.style.left = 'auto';
				}
				else
				{
					ll.style.left = lx + 'px';
					ll.style.right = 'auto';
				}

				ll.style.zIndex = '1200';
				if ( !onMain ) ll.style.display = 'none';
				llOpen = onMain && ( getComputedStyle( ll ).display !== 'none' );
				if ( llOpen ) vuoPositionPanel( ll, langBtn );
				vuoLangLabels();
			}

			langBtn.classList.toggle( 'vuo-btn-active', llOpen );
			langBtn.style.opacity = llOpen ? '1' : '0.45';
		}

		if ( vuoMusic.built && vuoMusic.btn && vuoSt.btn )
		{
			vuoMusic.btn.style.display = ( onMain && vuoCfg.music ) ? 'flex' : 'none';
			vuoMusic.btn.classList.toggle( 'vuo-playing', !!( vuoMusic.audio && vuoMusic.audio.src && !vuoMusic.audio.paused ) );
			vuoSt.btn.style.display = onMain ? 'flex' : 'none';
			if ( !onMain )
			{
				if ( vuoMusic.open ) vuoMusicToggle();
				if ( vuoSt.open ) vuoStToggle();
				vuoNpClose();
			}
			else if ( cin && cin.st != null )
			{
				vuoSt.btn.style.right = 'auto';
				vuoSt.btn.style.left = cin.st + 'px';
				if ( cin.mu != null )
				{
					vuoMusic.btn.style.right = 'auto';
					vuoMusic.btn.style.left = cin.mu + 'px';
				}
			}
			else if ( btn._vuoVanilla )
			{
				var vLang = document.querySelector( '#NavBar .button[ng-click="ToggleLanguage()"]' );
				var useLang = !!( vLang && vLang.getBoundingClientRect().width > 0 );
				var vAnchor = useLang ? vLang : btn;
				var vRect = vuoRect( vAnchor );
				var aOff = useLang ? vuoOff( 'navLgX' ) : vuoOff( 'navNwX' );
				if ( vRect.width > 0 )
				{
					var gRight = Math.round( vuoVW() - ( vRect.left - aOff ) + VUO_NAV_GAP );
					vuoSt.btn.style.left = 'auto';
					vuoSt.btn.style.right = gRight + 'px';
					var gW = vuoRect( vuoSt.btn ).width || 40;
					vuoMusic.btn.style.left = 'auto';
					vuoMusic.btn.style.right = Math.round( gRight + gW + VUO_NAV_GAP ) + 'px';
				}
			}
			else if ( btn._vuoVanillaRight || vuoCfg.menuLayout === 'gmod10' )
			{
				var rLang = document.querySelector( '#NavBar .button[ng-click="ToggleLanguage()"]' );
				var rUseLang = !!( rLang && rLang.getBoundingClientRect().width > 0 );
				var rAnchor = rUseLang ? rLang : btn;
				var rRect = vuoRect( rAnchor );
				var rOff = rUseLang ? vuoOff( 'navLgX' ) : vuoOff( 'navNwX' );
				if ( rRect.width > 0 )
				{
					var gLeft = Math.round( rRect.right - rOff + VUO_NAV_GAP );
					vuoSt.btn.style.right = 'auto';
					vuoSt.btn.style.left = gLeft + 'px';
					var gWr = vuoRect( vuoSt.btn ).width || 40;
					vuoMusic.btn.style.right = 'auto';
					vuoMusic.btn.style.left = Math.round( gLeft + gWr + VUO_NAV_GAP ) + 'px';
				}
			}
			else
			{
				vuoSt.btn.style.left = 'auto';
				vuoSt.btn.style.right = '5px';
				var gW2 = vuoRect( vuoSt.btn ).width || 40;
				vuoMusic.btn.style.left = 'auto';
				vuoMusic.btn.style.right = Math.round( 5 + gW2 + VUO_NAV_GAP ) + 'px';
			}

			if ( onMain )
			{
				if ( vuoSt.open )
				{
					vuoStFitSegs();
					vuoPositionPanel( vuoSt.panel, vuoSt.btn );
				}

				if ( vuoMusic.open )
				{
					vuoMusicWide();
					vuoMusicFitH();
					vuoPositionPanel( vuoMusic.panel, vuoMusic.btn );
				}
			}

			vuoUpdTick( onMain );
			vuoToastTick( onMain );
			if ( onMain ) vuoLogoTick();
			vuoG10Tick( onMain );
			vuoDdTick();
			vuoEdgeTick();
		}

		var vuoLeftBtns = document.querySelectorAll( '#NavBar .group.left .button' );
		for ( var lb_i = 0; lb_i < vuoLeftBtns.length; lb_i++ )
		{
			vuoLeftBtns[lb_i].style.opacity = '0.45';
		}

		var vuoNavPairs = [
			[ '#NavBar .button[ng-click="ToggleGames()"]', 'ul.games_list' ],
			[ '#NavBar .button[ng-click="ToggleGamemodes()"]', 'ul.gamemode_list' ],
			[ '#NavBar .button[ng-click^="TogglePopup"]', 'ul.kinect_settings' ],
			[ '#NavBar .button[ng-click="ToggleProblems()"]', null ]
		];

		window.vuoNavSnd = window.vuoNavSnd || {};
		for ( var p_i = 0; p_i < vuoNavPairs.length; p_i++ )
		{
			var pb = document.querySelector( vuoNavPairs[p_i][0] );
			if ( !pb ) continue;
			var open = false;
			if ( vuoNavPairs[p_i][1] )
			{
				var pp = document.querySelector( vuoNavPairs[p_i][1] );
				open = !!( pp && getComputedStyle( pp ).display !== 'none' );
			}
			else if ( vuoNavPairs[p_i][0].indexOf( 'ToggleProblems' ) >= 0 )
			{
				open = !!window.vuoProblemsOpen;
				vuoPushProblemsRect( pb );
			}

			pb.style.opacity = open ? '1' : '0.45';
			pb.classList.toggle( 'vuo-btn-active', open );
			if ( open && vuoNavPairs[p_i][1] && pp ) vuoPositionPanel( pp, pb );
		}

		var vPops = document.querySelectorAll( 'ul.popup' ), vPopOpened = false;
		for ( var vp_i = 0; vp_i < vPops.length; vp_i++ )
		{
			var vpOpen = getComputedStyle( vPops[vp_i] ).display !== 'none';
			if ( vpOpen && !vPops[vp_i]._vuoWasOpen ) vPopOpened = true;
			vPops[vp_i]._vuoWasOpen = vpOpen;
		}

		if ( vPopOpened ) vuoCloseTopPanels( 'popup' );
		vuoBadgeFit();

		var ubs = document.querySelectorAll( '.ugc_settings_button' );
		for ( var ub_i = 0; ub_i < ubs.length; ub_i++ )
		{
			var ubp = ubs[ub_i].parentElement;
			var ubPanel = ubp && ubp.querySelector( '.ugc_settings' );
			var ubCat = ( typeof Scope !== 'undefined' && Scope && typeof Scope.ToggleSettings === 'function' ) ? ( Scope.Category || '' ) : '';
			if ( ubp )
				ubp.classList.toggle( 'vuo-ugc-personal', ubCat === 'favorite' || ubCat === 'followed' || ubCat === 'mine' );
			if ( ubPanel && !ubPanel._vuoSubOnly )
			{
				ubPanel._vuoSubOnly = true;
				var subOnly = [ ubPanel.querySelector( '#FilterEnabledOnly' ), ubPanel.querySelector( '#UGCSortMethod_title' ) ];
				for ( var so_i = 0; so_i < subOnly.length; so_i++ )
				{
					if ( subOnly[so_i] && subOnly[so_i].parentElement )
						subOnly[so_i].parentElement.classList.add( 'vuo-ugc-subonly' );
				}

				var selAll = ubPanel.querySelector( 'a[ng-click="SelectAll()"]' );
				if ( selAll ) selAll.classList.add( 'vuo-ugc-subonly' );
			}

			ubs[ub_i].classList.toggle( 'vuo-on', !!( ubPanel && ubPanel.classList.contains( 'active' ) ) );
		}

		var sIG = vuoMainScope();
		var ig = sIG ? !!sIG.InGame : false;

		var cssShow = vuoCssBg() && !ig && !( window.vuoLiveOn && Date.now() - ( window.vuoLiveAt || 0 ) > 1600 );
		if ( window.vuoCssBgShown !== cssShow )
		{
			window.vuoCssBgShown = cssShow;
			var bgIds = [ 'vuo_bg', 'vuo_bg2', 'vuo_bg_overlay' ];
			for ( var bg_i = 0; bg_i < bgIds.length; bg_i++ )
			{
				var bgEl = document.getElementById( bgIds[bg_i] );
				if ( bgEl ) bgEl.style.display = cssShow ? 'block' : 'none';
			}
		}

		if ( typeof window.vuoLastInGame === 'undefined' ) window.vuoLastInGame = ig;
		if ( ig !== window.vuoLastInGame )
		{
			window.vuoLastInGame = ig;
			if ( ig ) vuoGameState( false, true );
			var lis = document.querySelectorAll( 'div[ng-controller="ControllerMain"] .options ul li' );
			for ( var li_i = 0; li_i < lis.length; li_i++ )
			{
				lis[li_i].style.animation = 'none';
				void lis[li_i].offsetWidth;
				lis[li_i].style.animation = '';
			}
		}

		var lang = ( typeof gScope !== 'undefined' && gScope ) ? gScope.Language : 'en';
		var state = onMain + '|' + hidden + '|' + lang;
		if ( state === _lastState ) return;
		_lastState = state;

		vuoNewsSpan.textContent = vuoGetNewsLabel();
		vuoNavRefreshLabels();

		btn.style.display = onMain ? 'flex' : 'none';

		btn.style.opacity = hidden ? '0.45' : '1';

		var nb = document.querySelector( '.news_buttons' );
		if ( nb )
		{
			var nbShow = ( !hidden && onMain );
			nb.style.visibility = 'visible';
			nb.style.transition = 'opacity 0.30s ease';
			nb.style.opacity = nbShow ? '1' : '0';
			nb.style.pointerEvents = nbShow ? 'auto' : 'none';
		}
	}, 50 );
}

function positionNewsBtn() {}

function vuoNavRefreshLabels()
{
	var ml = document.getElementById( 'vuo_music_label' );
	if ( ml )
	{
		var mt = vuoNavLabel( 'music' );
		if ( ml.textContent !== mt ) ml.textContent = mt;
	}

	var sl = document.getElementById( 'vuo_st_label' );
	if ( sl )
	{
		var st = vuoNavLabel( 'settings' );
		if ( sl.textContent !== st ) sl.textContent = st;
	}

	var mp = document.getElementById( 'vuo_mp_title_txt' );
	if ( mp )
	{
		var mpt = vuoNavLabel( 'music' );
		if ( mp.textContent !== mpt ) mp.textContent = mpt;
	}

	var lg = vuoNavLang();
	if ( lg !== _vuoLocLang )
	{
		_vuoLocLang = lg;
		vuoLocApply();
		if ( vuoMusic.built )
		{
			try
			{
				vuoMusicRenderList();
				vuoMusicSyncState();
			}
			catch ( e )
			{
				vuoWarn( 'translating the music panel', e );
			}
		}

		if ( vuoSt.built )
		{
			try
			{
				vuoStRenderBg();
				vuoStRenderScale();
				vuoStRenderFonts();
			}
			catch ( e )
			{
				vuoWarn( 'translating the settings', e );
			}
		}
	}
}

function vuoLangLabels()
{
	var items = document.querySelectorAll( '.language_list li' );
	var cur = vuoNavLang();
	var ul = document.querySelector( 'ul.language_list' );
	var busy = !!( ul && ul.classList.contains( 'vuo-pop-closing' ) );
	for ( var i = 0; i < items.length; i++ )
	{
		var li = items[i];
		if ( !li._vuoLangDone )
		{
			var img = li.querySelector( 'img' );
			if ( !img ) continue;
			var src = img.getAttribute( 'src' ) || img.getAttribute( 'ng-src' ) || '';
			var m = src.match( /localization\/([^\/]+?)\.png/i );
			if ( !m ) continue;
			var code = m[1].toLowerCase();
			var span = document.createElement( 'span' );
			span.className = 'vuo-langname';
			span.textContent = vuoLangNames[code] || code.toUpperCase();
			var fl = vuoFlagsEl( code );
			if ( fl )
			{
				li.appendChild( fl );
				li.classList.add( 'vuo-lang-svg' );
			}

			li.appendChild( span );
			li._vuoLang = code;
			li._vuoLangDone = true;
			li.style.setProperty( '--vuo-r', String( Math.floor( i / 2 ) ) );
		}

		if ( !busy ) li.classList.toggle( 'vuo-active', li._vuoLang === cur );
	}

	if ( !busy ) vuoLangHead( cur );
}

var VUO_FLAGS = {
	'bg': 'bg', 'cs': 'cz', 'da': 'dk', 'de': 'de', 'el': 'gr', 'en': 'us gb', 'en-pt': 'pirate', 'es-es': 'es', 'et': 'ee', 'fi': 'fi',
	'fr': 'fr', 'he': 'il', 'hr': 'hr', 'hu': 'hu', 'it': 'it', 'ja': 'jp', 'ko': 'kr', 'lt': 'lt', 'nl': 'nl', 'no': 'no',
	'pl': 'pl', 'pt-br': 'br', 'pt-pt': 'pt', 'ru': 'ru', 'sk': 'sk', 'sv-se': 'se', 'th': 'th', 'tr': 'tr', 'uk': 'ua',
	'vi': 'vn', 'zh-cn': 'cn', 'zh-tw': 'tw'
};

var VUO_LANG_EN = {
	'bg': 'Bulgarian', 'cs': 'Czech', 'da': 'Danish', 'de': 'German', 'el': 'Greek', 'en': 'English', 'en-pt': 'Pirate English',
	'es-es': 'Spanish', 'et': 'Estonian', 'fi': 'Finnish', 'fr': 'French', 'he': 'Hebrew', 'hr': 'Croatian', 'hu': 'Hungarian',
	'it': 'Italian', 'ja': 'Japanese', 'ko': 'Korean', 'lt': 'Lithuanian', 'nl': 'Dutch', 'no': 'Norwegian', 'pl': 'Polish',
	'pt-br': 'Portuguese (Brazil)', 'pt-pt': 'Portuguese (Portugal)', 'ru': 'Russian', 'sk': 'Slovak', 'sv-se': 'Swedish',
	'th': 'Thai', 'tr': 'Turkish', 'uk': 'Ukrainian', 'vi': 'Vietnamese', 'zh-cn': 'Chinese (Simplified)', 'zh-tw': 'Chinese (Traditional)'
};

function vuoFlagsEl( code )
{
	var f = VUO_FLAGS[code];
	if ( !f ) return null;
	var d = document.createElement( 'div' );
	d.className = 'vuo-flags';
	var l = f.split( ' ' );
	for ( var i = 0; i < l.length; i++ )
	{
		var im = document.createElement( 'img' );
		im.src = 'img/flags/' + l[i] + '.svg';
		im.alt = '';
		d.appendChild( im );
	}

	return d;
}

( function()
{
	var css = '', m = { england: 'gb-eng', scotland: 'gb-sct', wales: 'gb-wls', catalonia: 'es-ct', europeanunion: 'eu' };
	var l = ( 'england scotland wales catalonia europeanunion ' +
		'ad ae af ag ai al am ao ar as at au aw ax az ba bb bd be bf bg bh bi bj bm bn bo br bs bt bv bw by bz ca cc cd cf cg ch ci ck cl cm cn ' +
		'co cr cu cv cx cy cz de dj dk dm do dz ec ee eg eh er es et fi fj fk fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gs gt gu gw gy ' +
		'hk hm hn hr ht hu ic id ie il in io iq ir is it je jm jo jp ke kg kh ki km kn kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md ' +
		'me mg mh mk ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np nr nu nz om pa pe pf pg ph pk pl pm pn pr ps pt pw ' +
		'py qa re ro rs ru rw sa sb sc sd se sg sh si sj sk sl sm sn so sr st sv sy sz tc td tf tg th tj tk tl tm tn to tr tt tv tw tz ua ug um ' +
		'us uy uz va vc ve vg vi vn vu wf ws ye yt za zm zw' ).split( ' ' );

	for ( var i = 0; i < l.length; i++ )
		css += 'img.flag[src$="/flags16/' + l[i] + '.png"]{content:url("img/flags/small/' + ( m[ l[i] ] || l[i] ) + '.png")}';
	var s = document.createElement( 'style' );
	s.textContent = css;
	document.head.appendChild( s );
} )();

var vuoLang = { head: null, cur: null };
function vuoLangHead( cur )
{
	var ul = document.querySelector( 'ul.language_list' );
	if ( !ul ) return;
	var h = vuoLang.head;
	if ( !h || h.parentNode !== ul )
	{
		h = document.createElement( 'div' );
		h.className = 'vuo-lang-head';
		h.innerHTML = '<div class="vuo-lang-cap" data-l="t_lang">' + vuoT( 't_lang' ) + '</div><div class="vuo-lang-cur"></div>';
		ul.insertBefore( h, ul.firstChild );
		h._cur = h.querySelector( '.vuo-lang-cur' );
		vuoLang.head = h;
		vuoLang.cur = null;
	}

	if ( vuoLang.cur !== cur )
	{
		vuoLang.cur = cur;
		var nm = vuoLangNames[cur] || cur.toUpperCase(), en = VUO_LANG_EN[cur] || '';
		h._cur.innerHTML = '<div class="vuo-lang-curtxt"><div class="vuo-lang-curname"></div>' +
			( en && en !== nm ? '<div class="vuo-lang-cursub"></div>' : '' ) + '</div>';
		h._cur.querySelector( '.vuo-lang-curname' ).textContent = nm;
		var sb = h._cur.querySelector( '.vuo-lang-cursub' );
		if ( sb ) sb.textContent = en;
		var fl = vuoFlagsEl( cur );
		if ( fl ) h._cur.insertBefore( fl, h._cur.firstChild );
	}
}

function vuoPositionPanel( panel, btn )
{
	if ( !panel || !btn ) return;
	var br = vuoRect( btn );
	if ( br.width === 0 && br.height === 0 ) return;
	var pw = panel.offsetWidth, ph = panel.offsetHeight, W = vuoVW(), H = vuoVH(), g = 6;
	var left = br.right - pw;
	if ( left < g ) left = br.left;
	left = Math.max( g, Math.min( left, W - pw - g ) );
	var top = br.bottom + g;
	if ( top + ph > H - g ) top = br.top - ph - g;
	top = Math.max( g, Math.min( top, H - ph - g ) );
	panel.style.setProperty( 'position', 'fixed', 'important' );
	panel.style.setProperty( 'left', left + 'px', 'important' );
	panel.style.setProperty( 'right', 'auto', 'important' );
	panel.style.setProperty( 'bottom', 'auto', 'important' );
	panel.style.setProperty( 'top', top + 'px', 'important' );
	panel.style.setProperty( '--vuo-pop-dy', ( top + ph <= br.top + 1 ? 8 : -8 ) + 'px' );
}

function vuoBadgeFit()
{
	var b = document.querySelector( '#NavBar number' );
	if ( !b ) return;
	var hide = false, br = vuoRect( b );
	if ( br.width > 0 )
	{
		var ps = document.querySelectorAll( 'ul.popup' ), m = 6;
		for ( var i = 0; i < ps.length; i++ )
		{
			var p = ps[i];
			if ( p.classList.contains( 'vuo-pop-closing' ) || getComputedStyle( p ).display === 'none' ) continue;
			var r = vuoRect( p );
			if ( r.width > 0 && br.left < r.right + m && br.right > r.left - m && br.top < r.bottom + m && br.bottom > r.top - m )
			{
				hide = true;
				break;
			}
		}
	}

	if ( b.classList.contains( 'vuo-badge-off' ) !== hide ) b.classList.toggle( 'vuo-badge-off', hide );
}

window.vuoBadgeFit = vuoBadgeFit;
var vuoFollow = { until: 0, on: false };
function vuoFollowFrame()
{
	var h = window.location.hash;
	if ( h === '#/' || h === '#' || h === '' )
	{
		var np = document.querySelector( '.news' );
		if ( np && vuoNewsBtn ) vuoPositionPanel( np, vuoNewsBtn );
		var lb = document.querySelector( '#NavBar .button[ng-click="ToggleLanguage()"]' ), ll = document.querySelector( 'ul.language_list' );
		if ( lb && ll && getComputedStyle( ll ).display !== 'none' ) vuoPositionPanel( ll, lb );
		if ( vuoSt.open ) vuoPositionPanel( vuoSt.panel, vuoSt.btn );
		if ( vuoMusic.open ) vuoPositionPanel( vuoMusic.panel, vuoMusic.btn );
	}

	if ( Date.now() < vuoFollow.until ) requestAnimationFrame( vuoFollowFrame );
	else vuoFollow.on = false;
}

document.addEventListener( 'animationstart', function( e )
{
	if ( String( e.animationName ).indexOf( 'vuoNavIn' ) !== 0 ) return;
	vuoFollow.until = Date.now() + 700;
	if ( !vuoFollow.on )
	{
		vuoFollow.on = true;
		requestAnimationFrame( vuoFollowFrame );
	}
}, true );

function vuoPushProblemsRect( btn )
{
	if ( !btn || !vuoHasLua() ) return;
	if ( vuoIdle.ns && !btn.classList.contains( 'vuo-btn-active' ) ) return;
	var un = function( sel )
	{
		var els = document.querySelectorAll( sel ), u = null;
		for ( var i = 0; i < els.length; i++ )
		{
			var q = vuoRect( els[i] );
			if ( !( q.width > 0 && q.height > 0 ) ) continue;
			if ( !u ) u = [ q.left, q.top, q.right, q.bottom ];
			else
			{
				u[0] = Math.min( u[0], q.left );
				u[1] = Math.min( u[1], q.top );
				u[2] = Math.max( u[2], q.right );
				u[3] = Math.max( u[3], q.bottom );
			}
		}

		return u ? ( '{' + u.map( function( v ) { return Math.round( v * vuoZoom / 8 ) * 8; } ).join( ',' ) + '}' ) : '';
	};

	var nv = null, ob = vuoNavOtherRows( btn );
	for ( var j = 0; j < ob.length; j++ )
	{
		var q = ob[j];
		if ( !nv ) nv = [ q.left, q.top, q.right, q.bottom ];
		else
		{
			nv[0] = Math.min( nv[0], q.left );
			nv[1] = Math.min( nv[1], q.top );
			nv[2] = Math.max( nv[2], q.right );
			nv[3] = Math.max( nv[3], q.bottom );
		}
	}

	var mk = [ un( 'div[ng-controller="ControllerMain"] .options ul li a' ), un( VUO_LOGO_SEL + ', #vuo_g10logo' ), nv ? ( '{' + nv.map( function( v )
	{
		return Math.round( v * vuoZoom / 8 ) * 8;
	} ).join( ',' ) + '}' ) : '' ].filter( Boolean ).join( ',' );

	if ( vuoPushProblemsRect._menu !== mk )
	{
		vuoPushProblemsRect._menu = mk;
		vuoRun( 'VUO_MenuBoxes={' + mk + '}' );
	}

	var r = btn.getBoundingClientRect(), s = vuoZoom / vuoRectK;
	if ( r.width === 0 && r.height === 0 ) return;
	var L = r.left, T = r.top, R = r.right, B = r.bottom, nb = btn.querySelector( 'number' );
	if ( nb )
	{
		var nr = nb.getBoundingClientRect();
		if ( nr.width > 0 && nr.height > 0 )
		{
			L = Math.min( L, nr.left );
			T = Math.min( T, nr.top );
			R = Math.max( R, nr.right );
			B = Math.max( B, nr.bottom );
		}
	}

	var l = Math.round( L * s ), t = Math.round( T * s ), ri = Math.round( R * s ), b = Math.round( B * s );
	var key = l + ',' + t + ',' + ri + ',' + b;
	if ( vuoPushProblemsRect._last === key ) return;
	vuoPushProblemsRect._last = key;
	vuoRun( 'VUO_ProblemsBtn={' + key + '}' );
}

function vuoNavOtherRows( btn )
{
	var out = [], pr = btn.getBoundingClientRect(), nav = document.querySelectorAll( '#NavBar .button, #NavBar .smallicon, .vuo-corner-btn' );
	for ( var j = 0; j < nav.length; j++ )
	{
		if ( nav[j] === btn || btn.contains( nav[j] ) || nav[j].contains( btn ) ) continue;
		var q = vuoRect( nav[j] );
		if ( !( q.width > 0 && q.height > 0 ) ) continue;
		var cy = ( q.top + q.bottom ) / 2 * vuoRectK;
		if ( cy >= pr.top && cy <= pr.bottom ) continue;
		out.push( q );
	}

	return out;
}

function vuoProblemsClose()
{
	if ( !window.vuoProblemsOpen ) return;
	window.vuoProblemsOpen = false;
	vuoRun( 'if VUO_CloseProblems then VUO_CloseProblems() end' );
}

window.addEventListener( 'hashchange', vuoProblemsClose );
function vuoCloseTopPanels( keep )
{
	if ( keep !== 'problems' ) vuoProblemsClose();
	if ( keep !== 'music' && vuoMusic.open ) vuoMusicToggle();
	if ( keep !== 'settings' && vuoSt.open ) vuoStToggle();
	if ( keep !== 'news' && window.vuoNewsOpen )
	{
		window.vuoNewsOpen = false;
		window.vuoUserHideNews = true;
		try
		{
			var ne = document.querySelector( '[ng-controller="ControllerMain"]' );
			var ns = ( ne && angular.element( ne ).scope() ) || ( ( typeof scope !== 'undefined' && scope ) ? scope : null );
			if ( ns && ns.SetHideNewsList )
			{
				ns.SetHideNewsList( true, true );
				if ( !ns.$$phase && !ns.$root.$$phase ) ns.$apply();
			}
		}
		catch ( e )
		{
			vuoWarn( 'closing the news', e );
		}
	}

	if ( keep !== 'popup' && typeof $ !== 'undefined' && $.fn ) $( 'ul.popup:visible' ).hide();
}
