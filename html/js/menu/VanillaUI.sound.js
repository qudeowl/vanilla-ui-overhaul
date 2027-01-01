var VUO_UI = { focus: 'vuo_sounds/menu_focus.wav', accept: 'vuo_sounds/menu_accept.wav', back: 'vuo_sounds/menu_back.wav' };
var vuoSounds = { hover: null, click: null, back: null };

function vuoUiPlay( kind )
{
	if ( !vuoHasLua() ) return;
	var orig = lua._vuoOrigPlay || lua.PlaySound.bind( lua );
	if ( !vuoCfg.customSounds )
		return orig( kind === 'focus' ? 'garrysmod/ui_hover.wav' : ( kind === 'back' ? 'garrysmod/ui_return.wav' : 'garrysmod/ui_click.wav' ) );
	if ( kind === 'focus' && vuoSounds.hover ) return orig( vuoSounds.hover );
	if ( kind === 'accept' && vuoSounds.click ) return orig( vuoSounds.click );
	if ( kind === 'back' && vuoSounds.back ) return orig( vuoSounds.back );
	return orig( VUO_UI[kind] || VUO_UI.accept );
}

var vuoSndBack = false;
if ( !window._vuoSndCtxBound )
{
	window._vuoSndCtxBound = true;
	document.addEventListener( 'mousedown', function( e )
	{
		try
		{
			var t = e.target;
			if ( t && t.closest && t.closest( '.ui_sound_return, #BackToMenu' ) )
			{
				vuoSndBack = true;
				return;
			}

			var btn = t && t.closest && t.closest( '#NavBar .button, #NavBar .smallicon' );
			if ( btn )
			{
				var ngc = btn.getAttribute( 'ng-click' ) || '';
				var pop = /ToggleGames\b/.test( ngc ) ? 'ul.games_list'
					: /ToggleGamemodes\b/.test( ngc ) ? 'ul.gamemode_list'
					: /ToggleLanguage\b/.test( ngc ) ? 'ul.language_list'
					: /TogglePopup\b/.test( ngc ) ? 'ul.kinect_settings' : null;

				if ( pop )
				{
					var pp = document.querySelector( pop );
					vuoSndBack = !!( pp && getComputedStyle( pp ).display !== 'none' );
					return;
				}
			}

			vuoSndBack = false;
		}
		catch ( _ )
		{
			vuoSndBack = false;
		}
	}, true );
}

function vuoWrapSounds()
{
	if ( !vuoHasLua() || lua._vuoWrapped ) return;
	var orig = lua.PlaySound.bind( lua );
	lua._vuoOrigPlay = orig;

	lua.PlaySound = function( path )
	{
		if ( vuoCfg.customSounds && typeof path === 'string' )
		{
			if ( /ui_hover\.wav$/i.test( path ) ) return vuoUiPlay( 'focus' );
			if ( /ui_click\.wav$/i.test( path ) )
			{
				var b = vuoSndBack;
				vuoSndBack = false;
				return vuoUiPlay( b ? 'back' : 'accept' );
			}
		}

		return orig( path );
	};

	lua._vuoWrapped = true;
}

function vuoPanelSounds( root, hoverSel, clickSel )
{
	if ( !root || root._vuoSnd ) return;
	root._vuoSnd = true;
	var last = null;
	root.addEventListener( 'mouseover', function( e )
	{
		var t = e.target.closest( hoverSel );
		if ( t )
		{
			if ( t !== last )
			{
				last = t;
				vuoUiPlay( 'focus' );
			}
		}
		else
		{
			last = null;
		}
	} );

	root.addEventListener( 'mouseleave', function() { last = null; } );
	root.addEventListener( 'click', function( e )
	{
		if ( e.target.closest( clickSel ) ) vuoUiPlay( 'accept' );
	} );
}

window.vuoSetSounds = function( s )
{
	vuoSounds.hover = ( s && s.hover ) || null;
	vuoSounds.click = ( s && s.click ) || null;
	vuoSounds.back = ( s && s.back ) || null;
	vuoWrapSounds();
};

( function vuoEnsureWrap()
{
	if ( vuoHasLua() )
	{
		vuoWrapSounds();
		return;
	}

	setTimeout( vuoEnsureWrap, 200 );
} )();

( function()
{
	if ( window._vuoNativeSnd ) return;
	window._vuoNativeSnd = true;
	var backSel = 'pagination .back, a.bglink, .serverinfo .closebtn';
	var acceptSel = 'pagination .next, ' +
		'UL.category LI.mapicon, gamesettings .btn-primary, gamesettings .dropdown .label, gamesettings .dropdown .contents > div, ' +
		'.server_gamemodes .gamemode, .installgamemode, .serverlist .server, .serverlist .header > *, .favbutton, .serverinfo .btn-primary, .add_fav_server button, img.flag, ' +
		'ul.language_list li, ul.gamemode_list li, ul.games_list li.game-item, ' +
		'.ugc_settings_button, .ugc_settings a, .ugc_settings label';

	var hoverSel = backSel + ', ' + acceptSel;
	var last = null, lastAcc = 0;
	document.addEventListener( 'mouseover', function( e )
	{
		var t = e.target.closest && e.target.closest( hoverSel );
		if ( !t && e.target.id && e.target.matches && e.target.matches( '.ugc_settings input' ) )
			t = document.querySelector( '.ugc_settings label[for="' + e.target.id + '"]' ) || e.target;
		if ( t )
		{
			if ( t !== last )
			{
				last = t;
				vuoUiPlay( 'focus' );
			}
		}
		else
		{
			last = null;
		}
	} );

	document.addEventListener( 'click', function( e )
	{
		if ( !e.target.closest ) return;
		if ( e.target.closest( backSel ) ) return vuoUiPlay( 'back' );
		if ( e.target.closest( acceptSel ) || e.target.closest( '.ugc_settings input' ) )
		{
			var n = Date.now();
			if ( n - lastAcc < 80 ) return;
			lastAcc = n;
			return vuoUiPlay( 'accept' );
		}
	} );
} )();
