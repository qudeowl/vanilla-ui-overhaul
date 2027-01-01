if ( file.Exists( "vuo_reset.txt", "DATA" ) ) then

	cookie.Delete( "vuo_settings" )
	file.Delete( "vuo_settings.txt" )
	file.Delete( "vuo_reset.txt" )

end

local FontFolder = "materials/vuo_fonts"
local FontTypes = { "*.ttf", "*.otf" }

local function SaveLiveMark( on )

	if ( on ) then
		sql.Query( "INSERT OR REPLACE INTO cookies ( key, value ) VALUES ( 'vuo_livebg_try', '1' )" )
	else
		sql.Query( "DELETE FROM cookies WHERE key = 'vuo_livebg_try'" )
	end

end

local function GetRawSettings()

	local raw = cookie.GetString( "vuo_settings" )
	if ( raw and raw != "" ) then return raw end

	local legacy = file.Read( "vuo_settings.txt", "DATA" )
	if ( legacy and legacy != "" ) then return legacy end

end

if ( sql.QueryValue( "SELECT value FROM cookies WHERE key = 'vuo_livebg_try'" ) ) then

	SaveLiveMark( false )

	local raw = GetRawSettings()
	if ( raw ) then
		raw = string.gsub( raw, "\"liveBgAuto\"%s*:%s*%a+,?", "" )

		local new, n = string.gsub( raw, "\"liveBg\"%s*:%s*true", "\"liveBg\":false,\"liveBgAuto\":true" )
		if ( n > 0 ) then cookie.Set( "vuo_settings", new ) end
	end

end

local function SettingsToJS( raw )

	return "JSON.parse(\"" .. string.JavascriptSafe( raw ) .. "\")"

end

local function GetSettings()

	local raw = GetRawSettings()
	local cfg = raw and util.JSONToTable( raw )

	return istable( cfg ) and cfg or {}

end

local function CallMenu( js )

	if ( !IsValid( pnlMainMenu ) ) then return end

	pnlMainMenu:Call( js )

end

local function PushToMenu( name, delay, func )

	timer.Simple( delay, function()
		func()
		timer.Create( name, 1, 14, func )
	end )

end

local function FindFiles( folder, types )

	local found = {}
	for _, ext in ipairs( types ) do
		for _, fn in ipairs( file.Find( folder .. "/" .. ext, "GAME" ) or {} ) do
			table.insert( found, fn )
		end
	end

	table.sort( found )

	return found

end

local function ClampSetting( v, lo, hi, def )

	v = tonumber( v )
	if ( !v ) then return def end
	return math.Clamp( math.floor( v + 0.5 ), lo, hi )

end

local function GetUIScale( cfg )

	local s = tonumber( cfg.uiScale ) or 0
	if ( s > 0 ) then return math.Clamp( s, 0.75, 2 ) end
	return math.Clamp( math.Round( ScrH() / 1080 * 20 ) / 20, 1, 2 )

end

local function FindFontFile( name )

	if ( !isstring( name ) or name == "" ) then return end

	for _, fn in ipairs( FindFiles( FontFolder, FontTypes ) ) do
		if ( string.StripExtension( fn ) == name and !string.find( fn, "[\"\\]" ) ) then return fn end
	end

end

local CancelFade = Color( 0, 0, 0, 140 )

local BoxColors = {
	black = "0,0,0",
	dark = "25,25,25",
	gray = "75,75,75"
}

local function BuildStyleJS()

	local cfg = GetSettings()
	local rgb = "17,148,240"
	if ( isstring( cfg.accentBlue ) and string.match( cfg.accentBlue, "^%s*%d+%s*,%s*%d+%s*,%s*%d+%s*$" ) ) then
		rgb = cfg.accentBlue
	end

	local scale = math.Clamp( tonumber( cfg.ldInfoScale ) or 1, 0.7, 1.6 )
	local zoom = GetUIScale( cfg )

	local css = ":root{--vuo-a:" .. rgb ..
				";--ld-bg:rgba(" .. ( BoxColors[cfg.ldBox] or BoxColors.dark ) ..
				"," .. string.format( "%.2f", ClampSetting( cfg.ldBoxOp, 30, 100, 80 ) / 100 ) .. ")" ..
				";--vuo-vh:" .. string.format( "%.4f", ScrH() / zoom / 100 ) .. "px" ..
				";--ld-w:" .. ClampSetting( cfg.ldWidth, 180, 560, 280 ) .. "px" ..
				";--ld-bar:" .. ClampSetting( cfg.ldBar, 3, 16, 7 ) .. "px" ..
				";--ld-text:" .. ClampSetting( cfg.ldText, 10, 22, 13 ) .. "px" ..
				";--ld-info:" .. string.format( "%.2f", scale ) ..
				";--ld-y:" .. string.format( "%.2f", 1 - ClampSetting( cfg.ldY, 0, 100, 0 ) / 100 ) ..
				";--ld-iy:" .. string.format( "%.2f", 1 - ClampSetting( cfg.ldInfoY, 0, 100, 100 ) / 100 ) .. "}"

	if ( zoom != 1 ) then
		local z = string.format( "%.2f", zoom )
		css = css .. "#vuo_loading{zoom:" .. z .. "}.vuo-loading #container,.vuo-loading .server_info,.vuo-loading #spambox{zoom:" .. z .. "}"
		if ( zoom > 1 ) then
			css = css .. ".vuo-loading #logo{content:url(\"img/vuo_logo_brave.png\");width:201px;height:149px}"
		end
	end

	if ( cfg.ldStyle == "square" or cfg.ldStyle == "blocks" ) then
		css = css .. "#vuo_loading,#vuo_track,#vuo_fill,#vuo_cancel{border-radius:0 !important}"
	end

	if ( cfg.ldStyle == "blocks" ) then
		css = css .. "#vuo_track{width:calc(100% + 3px) !important;" ..
			"-webkit-mask-image:linear-gradient(90deg,#000 0,#000 calc(100% - 3px),transparent calc(100% - 3px));" ..
			"-webkit-mask-size:calc(var(--ld-bar,7px) * 1.6 + 3px) 100%;-webkit-mask-repeat:round}"
	end

	if ( cfg.ldInfoCorner == "square" ) then
		css = css .. ".server_info,#mapimg{border-radius:0 !important}"
	end

	if ( cfg.ldPos == "left" ) then
		css = css .. "#vuo_loading{left:24px !important;right:auto !important}"
	elseif ( cfg.ldPos == "center" ) then
		css = css .. "#vuo_loading{left:50% !important;right:auto !important;transform:translateX(-50%) translateY(calc(-100% * var(--ld-y,1))) !important}"
	end

	if ( cfg.ldInfoPos == "center" ) then
		css = css .. ".server_info{left:50% !important;" ..
			"transform:translateX(-50%) translateY(calc(-100% * var(--ld-iy,0) * var(--ld-info,1))) scale(var(--ld-info,1)) !important;" ..
			"transform-origin:top center !important}"
	elseif ( cfg.ldInfoPos == "right" ) then
		css = css .. ".server_info{left:auto !important;right:16px !important;transform-origin:top right !important}"
	end

	local font = FindFontFile( cfg.font )
	if ( font ) then
		css = css .. "@font-face{font-family:\"VUOLoadFont\";src:url(\"asset://garrysmod/materials/vuo_fonts/" .. font .. "\");font-display:swap}" ..
					 "body,#vuo_loading{font-family:\"VUOLoadFont\",'Roboto','Segoe UI','Noto Sans','Helvetica Neue',Arial,sans-serif !important}"
	end

	return "(function(){var id='vuo_accent_style';var s=document.getElementById(id);" ..
		   "if(!s){s=document.createElement('style');s.id=id;(document.head||document.documentElement).appendChild(s);}" ..
		   "s.textContent=" .. string.format( "%q", css ) .. ";document.documentElement.classList.add('vuo-ld-on');window.vuoLdBlocks=" .. tostring( cfg.ldStyle == "blocks" ) .. ";})();"

end

local PANEL = {}

function PANEL:Init()

	self:SetSize( ScrW(), ScrH() )
	self:ResetProgress()

end

function PANEL:ResetProgress()

	self.Injected = false
	self.LastStatus = "Connecting..."
	self.LastFraction = 0
	self.FilesNeeded = {}
	self.NumFilesNeeded = 0
	self.FilesDone = {}
	self.NumFilesDone = 0
	self.CountingFiles = false
	self.Cancelled = false
	self.MouseFree = false

end

function PANEL:ShowURL( url, force )

	if ( string.len( url ) < 5 ) then
		return
	end

	if ( IsValid( self.HTML ) ) then
		if ( !force ) then return end

		self:RunJavascript( "if(window.vuoLoadServer)vuoLoadServer('" .. url:JavascriptSafe() .. "')" )
		self.Injected = false
		self.LoadedURL = url
		return
	end

	self:SetSize( ScrW(), ScrH() )

	self.HTML = vgui.Create( "DHTML", self )
	self.HTML:SetSize( ScrW(), ScrH() )
	self.HTML:Dock( FILL )
	self.HTML:SetMouseInputEnabled( true )

	self.HTML.OnChangeTitle = function( _, title )
		if ( title == "VUO_CANCEL" ) then return self:CancelLoad() end

		local x, y, w, h = string.match( title, "^VUO_CANCEL_AT (%d+) (%d+) (%d+) (%d+)$" )
		if ( x ) then self:PlaceCancel( tonumber( x ), tonumber( y ), tonumber( w ), tonumber( h ) ) end
	end

	self.HTML.OnDocumentReady = function( html )
		self.Injected = false
		if ( IsValid( html ) ) then html:RunJavascript( BuildStyleJS() ) end
	end

	self.HTML:OpenURL( url )

	self:InvalidateLayout()
	self:SetMouseInputEnabled( true )

	self.LoadedURL = url

end

function PANEL:CancelLoad()

	self.Cancelled = true
	self.MouseFree = false
	RunConsoleCommand( "disconnect" )

end

function PANEL:PlaceCancel( x, y, w, h )

	if ( !IsValid( self.Cancel ) ) then
		self.Cancel = vgui.Create( "Panel", self )
		self.Cancel:SetCursor( "hand" )

		self.Cancel.OnMousePressed = function( _, code )
			if ( code == MOUSE_LEFT ) then self:CancelLoad() end
		end

		self.Cancel.OnCursorEntered = function()
			self:RunJavascript( "var c=document.getElementById('vuo_cancel');if(c)c.classList.add('vuo-hover');" )
		end

		self.Cancel.OnCursorExited = function()
			self:RunJavascript( "var c=document.getElementById('vuo_cancel');if(c)c.classList.remove('vuo-hover');" )
		end

		self.Cancel.Paint = function( _, pw, ph )
			if ( self.Cancelled ) then draw.RoundedBox( self.CancelRound, 0, 0, pw, ph, CancelFade ) end
			return true
		end
	end

	local cfg = GetSettings()
	local square = cfg.ldStyle == "square" or cfg.ldStyle == "blocks"

	self.CancelRound = square and 0 or math.Round( 4 * GetUIScale( cfg ) )
	self.Cancel:SetPos( x, y )
	self.Cancel:SetSize( w, h )

end

function PANEL:CheckCancel()

	if ( !input.IsMouseDown( MOUSE_LEFT ) ) then
		self.MouseFree = true
		return
	end

	if ( !self.MouseFree ) then return end
	self.MouseFree = false

	if ( !IsValid( self.Cancel ) or !self.Cancel:IsVisible() ) then return end

	local x, y = self.Cancel:CursorPos()
	if ( x >= 0 and y >= 0 and x < self.Cancel:GetWide() and y < self.Cancel:GetTall() ) then self:CancelLoad() end

end

function PANEL:PerformLayout()

	self:SetSize( ScrW(), ScrH() )

end

function PANEL:Paint()

	if ( self.LiveBG ) then
		VUO_LivePaint()
		if ( IsValid( pnlMainMenu ) and pnlMainMenu:IsVisible() ) then pnlMainMenu:PaintManual() end
		return true
	end

	if ( !IsValid( self.HTML ) or self.HTML:IsLoading() ) then
		surface.SetDrawColor( 0, 0, 0, 255 )
		surface.DrawRect( 0, 0, self:GetWide(), self:GetTall() )
	end

	if ( self.JavascriptRun && IsValid( self.HTML ) && !self.HTML:IsLoading() ) then

		self:RunJavascript( self.JavascriptRun )
		self.JavascriptRun = nil

	end

end

function PANEL:RunJavascript( str )

	if ( !IsValid( self.HTML ) ) then return end
	if ( self.HTML:IsLoading() ) then return end

	self.HTML:RunJavascript( str )

end

local LoadingCSS = [[
#vuo_loading
{
	position: fixed;
	right: 24px;
	top: calc(28px + (var(--vuo-vh,1vh) * 100 - 56px) * var(--ld-y,1));
	transform: translateY(calc(-100% * var(--ld-y,1)));
	background: var(--ld-bg,rgba(25,25,25,0.80));
	border: 1px solid transparent;
	border-radius: 5px;
	padding: 14px 16px 12px 16px;
	display: flex;
	flex-direction: row;
	align-items: center;
	gap: 12px;
	z-index: 2147483647;
	pointer-events: none;
	font-family: 'Roboto','Segoe UI','Noto Sans','Helvetica Neue',Arial,sans-serif;
	box-shadow: 0 4px 16px rgba(0,0,0,0.35);
}

#vuo_info
{
	display: flex;
	flex-direction: column;
	gap: 10px;
	width: var(--ld-w,280px);
}

#vuo_head
{
	display: flex;
	align-items: baseline;
	gap: 10px;
	min-width: 0;
}

#vuo_count
{
	display: none;
	flex-shrink: 0;
	font-size: calc(var(--ld-text,13px) * 0.85);
	font-weight: 500;
	color: rgba(214,220,230,0.70);
	letter-spacing: 0.04em;
	text-shadow: 0 1px 2px rgba(0,0,0,0.50);
	white-space: nowrap;
	line-height: 1.4;
	font-variant-numeric: tabular-nums;
}

#vuo_status
{
	flex: 1 1 auto;
	min-width: 0;
	font-size: var(--ld-text,13px);
	font-weight: 500;
	color: #eef1f6;
	letter-spacing: 0.06em;
	text-shadow: 0 1px 2px rgba(0,0,0,0.50);
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
	line-height: 1.4;
}

#vuo_cancel
{
	font-size: calc(var(--ld-text,13px) * 0.77);
	width: 6.6em;
	height: 2.2em;
	flex-shrink: 0;
	font-weight: 500;
	color: #e4e8ef;
	letter-spacing: 0.06em;
	border-radius: 4px;
	border: 1px solid transparent;
	background: rgba(255,255,255,0.10);
	display: flex;
	align-items: center;
	justify-content: center;
	pointer-events: auto;
	cursor: pointer;
	user-select: none;
	-webkit-user-select: none;
	transition: background 0.15s,color 0.15s;
}

#vuo_cancel:hover,
#vuo_cancel.vuo-hover
{
	background: rgba(255,255,255,0.18);
	color: #fff;
}

#vuo_cancel:active
{
	background: rgba(255,255,255,0.24);
}

#vuo_track
{
	width: 100%;
	height: var(--ld-bar,7px);
	background: rgba(255,255,255,0.12);
	border-radius: 9999px;
	overflow: hidden;
}

#vuo_fill
{
	height: 100%;
	width: 0%;
	border-radius: 9999px;
	background: rgba(var(--vuo-a,17,148,240),0.95);
	transition: width 0.40s cubic-bezier(0.4,0,0.2,1);
}
]]

local LoadingJS = [[
( function()
{
	if ( document.getElementById( 'vuo_loading' ) ) return;
	var s = document.createElement( 'style' );
	s.textContent = ]] .. string.format( "%q", LoadingCSS ) .. [[;
	document.head && document.head.appendChild( s );
	var d = document.createElement( 'div' );
	d.id = 'vuo_loading';
	d.innerHTML = '<div id="vuo_info"><div id="vuo_head"><div id="vuo_status">Connecting...</div>' +
		'<div id="vuo_count"></div></div><div id="vuo_track"><div id="vuo_fill"></div></div></div><div id="vuo_cancel">Cancel</div>';
	document.body && document.body.appendChild( d );
	var c = document.getElementById( 'vuo_cancel' );
	if ( c )
		c.addEventListener( 'click', function()
		{
			document.title = 'VUO_CANCEL';
			setTimeout( function() { document.title = 'Loading..'; }, 400 );
		} );

	window.SetLoadingFraction = function( f )
	{
		var el = document.getElementById( 'vuo_fill' );
		if ( !el ) return;
		f = Math.max( 0, Math.min( 1, f ) );
		if ( window.vuoLdBlocks )
		{
			var tr = document.getElementById( 'vuo_track' );
			var per = ( tr ? tr.offsetHeight : 7 ) * 1.6 + 3;
			var n = tr ? Math.max( 1, Math.round( tr.offsetWidth / per ) ) : 1;
			f = Math.floor( f * n + 0.001 ) / n;
		}

		el.style.width = ( f * 100 ) + '%';
	};

	window.SetStatusChanged = function( t )
	{
		var el = document.getElementById( 'vuo_status' );
		if ( el && t ) el.innerText = t;
	};

	window.vuoSetCount = function( a, b )
	{
		var el = document.getElementById( 'vuo_count' );
		if ( !el ) return;
		if ( b > 0 )
		{
			el.innerText = a + ' / ' + b;
			el.style.display = 'block';
		}
		else
		{
			el.innerText = '';
			el.style.display = 'none';
		}
	};
} )();
]]

local CancelJS = [[
( function()
{
	if ( window.vuoPlaceCancel ) return;
	var last = '';
	window.vuoPlaceCancel = function()
	{
		var c = document.getElementById( 'vuo_cancel' );
		if ( !c ) return;
		var r = c.getBoundingClientRect();
		var sizes = [ 1, parseFloat( getComputedStyle( c.parentNode ).zoom ) || 1 ];
		for ( var i = 0; i < sizes.length; i++ )
		{
			var k = sizes[i], y = ( r.top + r.height / 2 ) * k;
			if ( document.elementFromPoint( ( r.left + 3 ) * k, y ) !== c ) continue;
			if ( document.elementFromPoint( ( r.right - 3 ) * k, y ) !== c ) continue;
			var at = [ r.left * k, r.top * k, r.width * k, r.height * k ].map( Math.round ).join( ' ' );
			if ( at !== last ) document.title = 'VUO_CANCEL_AT ' + at;
			last = at;
			return;
		}
	};

	window.addEventListener( 'resize', window.vuoPlaceCancel );
	setTimeout( window.vuoPlaceCancel, 500 );
} )();
]]

local StatusFractions = {
	["Sending client info"] = 0.05,
	["Receiving server info"] = 0.10,
	["Requesting resources"] = 0.15,
	["Downloading resources"] = 0.25,
	["Loading resources"] = 0.45,
	["Starting Lua"] = 0.65,
	["Lua Started"] = 0.85,
	["Initializing game"] = 0.92,
}

local function GetStatusFraction( str )

	for key, fraction in pairs( StatusFractions ) do
		if ( string.find( str, key, 1, true ) ) then return fraction end
	end

end

local Translations = {
	connecting = {
		bg = "Свързване...", cs = "Připojování...", da = "Opretter forbindelse...", de = "Verbinde...", el = "Σύνδεση...",
		["en-pt"] = "Settin' sail...", ["es-es"] = "Conectando...", et = "Ühendamine...", fi = "Yhdistetään...", fr = "Connexion...",
		he = "מתחבר...", hr = "Povezivanje...", hu = "Csatlakozás...", it = "Connessione...", ja = "接続中...", ko = "연결 중...", lt = "Jungiamasi...",
		nl = "Verbinden...", no = "Kobler til...", pl = "Łączenie...", ["pt-br"] = "Conectando...", ["pt-pt"] = "A ligar...", ru = "Подключение...",
		sk = "Pripájanie...", ["sv-se"] = "Ansluter...", th = "กำลังเชื่อมต่อ...", tr = "Bağlanılıyor...", uk = "Підключення...",
		vi = "Đang kết nối...", ["zh-cn"] = "正在连接...", ["zh-tw"] = "正在連線..."
	},
	lua_starting = {
		bg = "Стартиране на Lua...", cs = "Spouštění Lua...", da = "Starter Lua...", de = "Lua wird gestartet...", el = "Εκκίνηση Lua...",
		["en-pt"] = "Firin' up the Lua...", ["es-es"] = "Iniciando Lua...", et = "Lua käivitamine...", fi = "Käynnistetään Luaa...",
		fr = "Démarrage de Lua...", he = "מפעיל את Lua...", hr = "Pokretanje Lua...", hu = "Lua indítása...", it = "Avvio di Lua...",
		ja = "Lua を起動中...", ko = "Lua 시작 중...", lt = "Paleidžiama Lua...", nl = "Lua wordt gestart...", no = "Starter Lua...",
		pl = "Uruchamianie Lua...", ["pt-br"] = "Iniciando Lua...", ["pt-pt"] = "A iniciar Lua...", ru = "Запуск Lua...", sk = "Spúšťanie Lua...",
		["sv-se"] = "Startar Lua...", th = "กำลังเริ่ม Lua...", tr = "Lua başlatılıyor...", uk = "Запуск Lua...", vi = "Đang khởi động Lua...",
		["zh-cn"] = "正在启动 Lua...", ["zh-tw"] = "正在啟動 Lua..."
	},
	lua_started = {
		bg = "Lua е стартиран!", cs = "Lua spuštěna!", da = "Lua startet!", de = "Lua gestartet!", el = "Το Lua ξεκίνησε!",
		["en-pt"] = "Lua be runnin'!", ["es-es"] = "¡Lua iniciado!", et = "Lua käivitatud!", fi = "Lua käynnistetty!", fr = "Lua démarré !",
		he = "Lua הופעל!", hr = "Lua pokrenut!", hu = "Lua elindult!", it = "Lua avviato!", ja = "Lua を起動しました！", ko = "Lua 시작됨!",
		lt = "Lua paleista!", nl = "Lua gestart!", no = "Lua startet!", pl = "Lua uruchomione!", ["pt-br"] = "Lua iniciado!",
		["pt-pt"] = "Lua iniciado!", ru = "Lua запущен!", sk = "Lua spustená!", ["sv-se"] = "Lua startat!", th = "เริ่ม Lua แล้ว!",
		tr = "Lua başlatıldı!", uk = "Lua запущено!", vi = "Đã khởi động Lua!", ["zh-cn"] = "Lua 已启动！", ["zh-tw"] = "Lua 已啟動！"
	},
	lua_received = {
		bg = "Всички нужни Lua файлове са получени!", cs = "Všechny potřebné soubory Lua přijaty!", da = "Alle nødvendige Lua-filer modtaget!",
		de = "Alle benötigten Lua-Dateien empfangen!", el = "Ελήφθησαν όλα τα απαραίτητα αρχεία Lua!", ["en-pt"] = "Got all the Lua we be needin'!",
		["es-es"] = "¡Recibidos todos los archivos Lua necesarios!", et = "Kõik vajalikud Lua failid on käes!",
		fi = "Kaikki tarvittavat Lua-tiedostot vastaanotettu!", fr = "Tous les fichiers Lua nécessaires ont été reçus !",
		he = "התקבלו כל קבצי ה-Lua הדרושים!", hr = "Primljene su sve potrebne Lua datoteke!", hu = "Minden szükséges Lua-fájl megérkezett!",
		it = "Ricevuti tutti i file Lua necessari!", ja = "必要な Lua ファイルをすべて受信しました！", ko = "필요한 Lua 파일을 모두 받았습니다!",
		lt = "Gauti visi reikalingi Lua failai!", nl = "Alle benodigde Lua-bestanden ontvangen!", no = "Mottok alle nødvendige Lua-filer!",
		pl = "Odebrano wszystkie potrzebne pliki Lua!", ["pt-br"] = "Todos os arquivos Lua necessários foram recebidos!",
		["pt-pt"] = "Todos os ficheiros Lua necessários foram recebidos!", ru = "Все нужные файлы Lua получены!",
		sk = "Všetky potrebné súbory Lua prijaté!", ["sv-se"] = "Alla nödvändiga Lua-filer har tagits emot!",
		th = "ได้รับไฟล์ Lua ที่จำเป็นครบแล้ว!", tr = "Gereken tüm Lua dosyaları alındı!", uk = "Усі потрібні файли Lua отримано!",
		vi = "Đã nhận đủ các tệp Lua cần thiết!", ["zh-cn"] = "已收到所有需要的 Lua 文件！", ["zh-tw"] = "已收到所有需要的 Lua 檔案！"
	},
	lua_requesting = {
		bg = "Изискване на {n} Lua файла от сървъра...", cs = "Vyžadování {n} souborů Lua ze serveru...",
		da = "Anmoder om {n} Lua-filer fra serveren...", de = "{n} Lua-Dateien werden vom Server angefordert...",
		el = "Αίτηση {n} αρχείων Lua από τον διακομιστή...", ["en-pt"] = "Askin' the server fer {n} Lua files...",
		["es-es"] = "Solicitando {n} archivos Lua al servidor...", et = "Serverilt küsitakse {n} Lua faili...",
		fi = "Pyydetään {n} Lua-tiedostoa palvelimelta...", fr = "Demande de {n} fichiers Lua au serveur...", he = "מבקש {n} קבצי Lua מהשרת...",
		hr = "Traženje {n} Lua datoteka od poslužitelja...", hu = "{n} Lua-fájl lekérése a szerverről...",
		it = "Richiesta di {n} file Lua al server...", ja = "サーバーに {n} 個の Lua ファイルを要求中...", ko = "서버에 Lua 파일 {n}개 요청 중...",
		lt = "Iš serverio prašoma {n} Lua failų...", nl = "{n} Lua-bestanden opvragen bij de server...", no = "Ber serveren om {n} Lua-filer...",
		pl = "Pobieranie {n} plików Lua z serwera...", ["pt-br"] = "Solicitando {n} arquivos Lua do servidor...",
		["pt-pt"] = "A pedir {n} ficheiros Lua ao servidor...", ru = "Запрос {n} файлов Lua с сервера...",
		sk = "Vyžadovanie {n} súborov Lua zo servera...", ["sv-se"] = "Begär {n} Lua-filer från servern...",
		th = "กำลังขอไฟล์ Lua {n} ไฟล์จากเซิร์ฟเวอร์...", tr = "Sunucudan {n} Lua dosyası isteniyor...", uk = "Запит {n} файлів Lua із сервера...",
		vi = "Đang yêu cầu {n} tệp Lua từ máy chủ...", ["zh-cn"] = "正在向服务器请求 {n} 个 Lua 文件...", ["zh-tw"] = "正在向伺服器請求 {n} 個 Lua 檔案..."
	},
	ws_mounting = {
		bg = "Зареждане на добавки от Работилницата", cs = "Připojování doplňků z Workshopu", da = "Indlæser Workshop-tilføjelser",
		de = "Workshop-Addons werden eingebunden", el = "Φόρτωση πρόσθετων του Εργαστηρίου", ["en-pt"] = "Loadin' Workshop plunder",
		["es-es"] = "Montando complementos del Workshop", et = "Workshopi lisade laadimine", fi = "Ladataan Workshop-lisäosia",
		fr = "Montage des addons du Workshop", he = "טוען תוספים מה-Workshop", hr = "Učitavanje Workshop dodataka",
		hu = "Műhely-kiegészítők betöltése", it = "Caricamento addon del Workshop", ja = "ワークショップのアドオンをマウント中", ko = "창작마당 애드온 마운트 중",
		lt = "Prijungiami Workshop priedai", nl = "Workshop-add-ons laden", no = "Laster inn Workshop-tillegg",
		pl = "Montowanie dodatków z Warsztatu", ["pt-br"] = "Montando addons da Oficina", ["pt-pt"] = "A montar addons do Workshop",
		ru = "Подключение аддонов Мастерской", sk = "Pripájanie doplnkov z Workshopu", ["sv-se"] = "Laddar Workshop-tillägg",
		th = "กำลังโหลดแอดออนจากเวิร์กช็อป", tr = "Atölye eklentileri yükleniyor", uk = "Підключення аддонів Майстерні",
		vi = "Đang gắn addon từ Workshop", ["zh-cn"] = "正在挂载创意工坊插件", ["zh-tw"] = "正在掛載工作坊附加元件"
	},
	ws_complete = {
		bg = "Работилницата е готова!", cs = "Workshop dokončen!", da = "Workshop færdig!", de = "Workshop abgeschlossen!",
		el = "Το Εργαστήριο ολοκληρώθηκε!", ["en-pt"] = "Workshop be shipshape!", ["es-es"] = "¡Workshop completado!", et = "Workshop valmis!",
		fi = "Workshop valmis!", fr = "Workshop terminé !", he = "ה-Workshop הושלם!", hr = "Workshop dovršen!", hu = "Műhely kész!",
		it = "Workshop completato!", ja = "ワークショップ完了！", ko = "창작마당 완료!", lt = "Workshop baigta!", nl = "Workshop voltooid!",
		no = "Workshop fullført!", pl = "Warsztat gotowy!", ["pt-br"] = "Oficina concluída!", ["pt-pt"] = "Workshop concluído!",
		ru = "Мастерская готова!", sk = "Workshop dokončený!", ["sv-se"] = "Workshop klar!", th = "เวิร์กช็อปเสร็จสมบูรณ์!",
		tr = "Atölye tamamlandı!", uk = "Майстерню завершено!", vi = "Đã xong Workshop!", ["zh-cn"] = "创意工坊已完成！", ["zh-tw"] = "工作坊已完成！"
	},
	ws_waiting = {
		bg = "Изчакване на Работилницата в Steam...", cs = "Čekání na dokončení Steam Workshopu...",
		da = "Venter på, at Steam Workshop bliver færdig...", de = "Warte auf den Steam Workshop...", el = "Αναμονή για το Εργαστήριο του Steam...",
		["en-pt"] = "Waitin' on the Steam Workshop...", ["es-es"] = "Esperando a que termine Steam Workshop...",
		et = "Ootan Steam Workshopi lõpetamist...", fi = "Odotetaan Steam Workshopin valmistumista...", fr = "En attente du Steam Workshop...",
		he = "ממתין לסיום Steam Workshop...", hr = "Čekanje da Steam Workshop završi...", hu = "Várakozás a Steam Műhelyre...",
		it = "In attesa dello Steam Workshop...", ja = "Steam ワークショップの完了を待機中...", ko = "Steam 창작마당 완료 대기 중...",
		lt = "Laukiama, kol baigs Steam Workshop...", nl = "Wachten tot Steam Workshop klaar is...",
		no = "Venter på at Steam Workshop blir ferdig...", pl = "Oczekiwanie na Warsztat Steam...",
		["pt-br"] = "Aguardando a Oficina Steam terminar...", ["pt-pt"] = "A aguardar que o Steam Workshop termine...",
		ru = "Ожидание Мастерской Steam...", sk = "Čaká sa na dokončenie Steam Workshopu...",
		["sv-se"] = "Väntar på att Steam Workshop ska bli klar...", th = "กำลังรอให้ Steam เวิร์กช็อปเสร็จสิ้น...",
		tr = "Steam Atölyesi'nin bitirmesi bekleniyor...", uk = "Очікування Майстерні Steam...", vi = "Đang chờ Steam Workshop hoàn tất...",
		["zh-cn"] = "正在等待 Steam 创意工坊完成...", ["zh-tw"] = "正在等待 Steam 工作坊完成..."
	},
	ws_fetching = {
		bg = "Получаване на информация за добавките...", cs = "Získávání informací o doplňcích z Workshopu...",
		da = "Henter info om Workshop-tilføjelser...", de = "Infos zu Workshop-Addons werden abgerufen...",
		el = "Λήψη πληροφοριών για τα πρόσθετα...", ["en-pt"] = "Scoutin' the Workshop plunder...",
		["es-es"] = "Obteniendo información de los complementos del Workshop...", et = "Workshopi lisade teabe hankimine...",
		fi = "Haetaan tietoja Workshop-lisäosista...", fr = "Récupération des infos des addons du Workshop...",
		he = "מקבל מידע על תוספי ה-Workshop...", hr = "Dohvaćanje podataka o Workshop dodacima...", hu = "Műhely-kiegészítők adatainak lekérése...",
		it = "Recupero informazioni sugli addon del Workshop...", ja = "ワークショップのアドオン情報を取得中...", ko = "창작마당 애드온 정보 가져오는 중...",
		lt = "Gaunama informacija apie Workshop priedus...", nl = "Info over Workshop-add-ons ophalen...", no = "Henter info om Workshop-tillegg...",
		pl = "Pobieranie informacji o dodatkach z Warsztatu...", ["pt-br"] = "Obtendo informações dos addons da Oficina...",
		["pt-pt"] = "A obter informações dos addons do Workshop...", ru = "Получение данных об аддонах Мастерской...",
		sk = "Získavanie informácií o doplnkoch z Workshopu...", ["sv-se"] = "Hämtar info om Workshop-tillägg...",
		th = "กำลังดึงข้อมูลแอดออนจากเวิร์กช็อป...", tr = "Atölye eklentilerinin bilgileri alınıyor...",
		uk = "Отримання даних про аддони Майстерні...", vi = "Đang lấy thông tin addon Workshop...", ["zh-cn"] = "正在获取创意工坊插件信息...",
		["zh-tw"] = "正在取得工作坊附加元件資訊..."
	},
	ws_downloading = {
		bg = "Изтегляне на съдържание от Работилницата", cs = "Stahování obsahu z Workshopu", da = "Henter Workshop-indhold",
		de = "Workshop-Inhalte werden heruntergeladen", el = "Λήψη περιεχομένου Εργαστηρίου", ["en-pt"] = "Haulin' in Workshop booty",
		["es-es"] = "Descargando contenido del Workshop", et = "Workshopi sisu allalaadimine", fi = "Ladataan Workshop-sisältöä",
		fr = "Téléchargement du contenu du Workshop", he = "מוריד תוכן מה-Workshop", hr = "Preuzimanje Workshop sadržaja",
		hu = "Műhely-tartalom letöltése", it = "Download dei contenuti del Workshop", ja = "ワークショップのコンテンツをダウンロード中", ko = "창작마당 콘텐츠 다운로드 중",
		lt = "Atsisiunčiamas Workshop turinys", nl = "Workshop-inhoud downloaden", no = "Laster ned Workshop-innhold",
		pl = "Pobieranie zawartości z Warsztatu", ["pt-br"] = "Baixando conteúdo da Oficina", ["pt-pt"] = "A transferir conteúdo do Workshop",
		ru = "Загрузка контента Мастерской", sk = "Sťahovanie obsahu z Workshopu", ["sv-se"] = "Laddar ner Workshop-innehåll",
		th = "กำลังดาวน์โหลดเนื้อหาจากเวิร์กช็อป", tr = "Atölye içeriği indiriliyor", uk = "Завантаження вмісту Майстерні",
		vi = "Đang tải nội dung Workshop", ["zh-cn"] = "正在下载创意工坊内容", ["zh-tw"] = "正在下載工作坊內容"
	},
	cache_loading = {
		bg = "Зареждане на кеша на сървъра...", cs = "Načítání mezipaměti serveru...", da = "Indlæser serverens cache...",
		de = "Server-Cache wird geladen...", el = "Φόρτωση προσωρινής μνήμης διακομιστή...", ["en-pt"] = "Haulin' the server's cache aboard...",
		["es-es"] = "Cargando la caché del servidor...", et = "Serveri vahemälu laadimine...", fi = "Ladataan palvelimen välimuistia...",
		fr = "Chargement du cache du serveur...", he = "טוען את מטמון השרת...", hr = "Učitavanje predmemorije poslužitelja...",
		hu = "Szerver gyorsítótárának betöltése...", it = "Caricamento della cache del server...", ja = "サーバーキャッシュを読み込み中...", ko = "서버 캐시 불러오는 중...",
		lt = "Įkeliama serverio talpykla...", nl = "Servercache laden...", no = "Laster inn serverbuffer...",
		pl = "Wczytywanie pamięci podręcznej serwera...", ["pt-br"] = "Carregando o cache do servidor...",
		["pt-pt"] = "A carregar a cache do servidor...", ru = "Загрузка кэша сервера...", sk = "Načítavanie vyrovnávacej pamäte servera...",
		["sv-se"] = "Laddar serverns cache...", th = "กำลังโหลดแคชของเซิร์ฟเวอร์...", tr = "Sunucu önbelleği yükleniyor...",
		uk = "Завантаження кешу сервера...", vi = "Đang tải bộ nhớ đệm máy chủ...", ["zh-cn"] = "正在加载服务器缓存...", ["zh-tw"] = "正在載入伺服器快取..."
	},
	map_loading = {
		bg = "Зареждане на картата...", cs = "Načítání mapy...", da = "Indlæser banen...", de = "Karte wird geladen...", el = "Φόρτωση χάρτη...",
		["en-pt"] = "Unrollin' the map...", ["es-es"] = "Cargando el mapa...", et = "Kaardi laadimine...", fi = "Ladataan karttaa...",
		fr = "Chargement de la carte...", he = "טוען את המפה...", hr = "Učitavanje mape...", hu = "Pálya betöltése...",
		it = "Caricamento della mappa...", ja = "マップを読み込み中...", ko = "맵 불러오는 중...", lt = "Įkeliamas žemėlapis...", nl = "Map laden...",
		no = "Laster inn kartet...", pl = "Wczytywanie mapy...", ["pt-br"] = "Carregando o mapa...", ["pt-pt"] = "A carregar o mapa...",
		ru = "Загрузка карты...", sk = "Načítavanie mapy...", ["sv-se"] = "Laddar kartan...", th = "กำลังโหลดแผนที่...", tr = "Harita yükleniyor...",
		uk = "Завантаження мапи...", vi = "Đang tải bản đồ...", ["zh-cn"] = "正在加载地图...", ["zh-tw"] = "正在載入地圖..."
	},
	files_downloading = {
		bg = "Изтегляне на файлове...", cs = "Stahování souborů...", da = "Henter filer...", de = "Dateien werden heruntergeladen...",
		el = "Λήψη αρχείων...", ["en-pt"] = "Haulin' in the cargo...", ["es-es"] = "Descargando archivos...", et = "Failide allalaadimine...",
		fi = "Ladataan tiedostoja...", fr = "Téléchargement des fichiers...", he = "מוריד קבצים...", hr = "Preuzimanje datoteka...",
		hu = "Fájlok letöltése...", it = "Download dei file...", ja = "ファイルをダウンロード中...", ko = "파일 다운로드 중...", lt = "Atsisiunčiami failai...",
		nl = "Bestanden downloaden...", no = "Laster ned filer...", pl = "Pobieranie plików...", ["pt-br"] = "Baixando arquivos...",
		["pt-pt"] = "A transferir ficheiros...", ru = "Загрузка файлов...", sk = "Sťahovanie súborov...", ["sv-se"] = "Laddar ner filer...",
		th = "กำลังดาวน์โหลดไฟล์...", tr = "Dosyalar indiriliyor...", uk = "Завантаження файлів...", vi = "Đang tải tệp...", ["zh-cn"] = "正在下载文件...",
		["zh-tw"] = "正在下載檔案..."
	},
	local_server = {
		bg = "Стартиране на локален сървър...", cs = "Spouštění místního serveru...", da = "Starter lokal server...",
		de = "Lokaler Server wird gestartet...", el = "Εκκίνηση τοπικού διακομιστή...", ["en-pt"] = "Hoistin' a local server...",
		["es-es"] = "Iniciando servidor local...", et = "Kohaliku serveri käivitamine...", fi = "Käynnistetään paikallista palvelinta...",
		fr = "Démarrage du serveur local...", he = "מפעיל שרת מקומי...", hr = "Pokretanje lokalnog poslužitelja...",
		hu = "Helyi szerver indítása...", it = "Avvio del server locale...", ja = "ローカルサーバーを起動中...", ko = "로컬 서버 시작 중...",
		lt = "Paleidžiamas vietinis serveris...", nl = "Lokale server starten...", no = "Starter lokal server...",
		pl = "Uruchamianie serwera lokalnego...", ["pt-br"] = "Iniciando servidor local...", ["pt-pt"] = "A iniciar o servidor local...",
		ru = "Запуск локального сервера...", sk = "Spúšťanie lokálneho servera...", ["sv-se"] = "Startar lokal server...",
		th = "กำลังเริ่มเซิร์ฟเวอร์ภายในเครื่อง...", tr = "Yerel sunucu başlatılıyor...", uk = "Запуск локального сервера...",
		vi = "Đang khởi động máy chủ cục bộ...", ["zh-cn"] = "正在启动本地服务器...", ["zh-tw"] = "正在啟動本機伺服器..."
	},
	string_tables = {
		bg = "Получаване на таблици с низове...", cs = "Načítání tabulek řetězců...", da = "Henter strengtabeller...",
		de = "String-Tabellen werden abgerufen...", el = "Λήψη πινάκων συμβολοσειρών...", ["en-pt"] = "Haulin' in the string tables...",
		["es-es"] = "Obteniendo tablas de cadenas...", et = "Stringitabelite hankimine...", fi = "Haetaan merkkijonotaulukoita...",
		fr = "Récupération des tables de chaînes...", he = "מקבל טבלאות מחרוזות...", hr = "Dohvaćanje tablica nizova...",
		hu = "Sztringtáblák lekérése...", it = "Recupero delle tabelle di stringhe...", ja = "文字列テーブルを取得中...", ko = "문자열 테이블 가져오는 중...",
		lt = "Gaunamos eilučių lentelės...", nl = "Stringtabellen ophalen...", no = "Henter strengtabeller...", pl = "Pobieranie tablic ciągów...",
		["pt-br"] = "Obtendo tabelas de strings...", ["pt-pt"] = "A obter tabelas de strings...", ru = "Получение таблиц строк...",
		sk = "Získavanie tabuliek reťazcov...", ["sv-se"] = "Hämtar strängtabeller...", th = "กำลังดึงตารางสตริง...",
		tr = "Metin tabloları alınıyor...", uk = "Отримання таблиць рядків...", vi = "Đang lấy bảng chuỗi...", ["zh-cn"] = "正在获取字符串表...",
		["zh-tw"] = "正在取得字串表..."
	},
	fully_connected = {
		bg = "Връзката е установена!", cs = "Plně připojeno!", da = "Fuldt forbundet!", de = "Vollständig verbunden!", el = "Πλήρως συνδεδεμένο!",
		["en-pt"] = "All hands aboard!", ["es-es"] = "¡Conectado por completo!", et = "Täielikult ühendatud!", fi = "Yhteys muodostettu!",
		fr = "Entièrement connecté !", he = "החיבור הושלם!", hr = "Potpuno povezano!", hu = "Teljesen csatlakozva!", it = "Connessione completata!",
		ja = "接続が完了しました！", ko = "연결 완료!", lt = "Visiškai prisijungta!", nl = "Volledig verbonden!", no = "Fullt tilkoblet!",
		pl = "Połączono w pełni!", ["pt-br"] = "Totalmente conectado!", ["pt-pt"] = "Totalmente ligado!", ru = "Подключение установлено!",
		sk = "Plne pripojené!", ["sv-se"] = "Fullt ansluten!", th = "เชื่อมต่อเรียบร้อยแล้ว!", tr = "Bağlantı tamamlandı!",
		uk = "Підключення встановлено!", vi = "Đã kết nối hoàn toàn!", ["zh-cn"] = "已完全连接！", ["zh-tw"] = "已完全連線！"
	},
	ready = {
		bg = "Готово за игра!", cs = "Připraveno ke hraní!", da = "Klar til at spille!", de = "Bereit zum Spielen!", el = "Έτοιμο για παιχνίδι!",
		["en-pt"] = "Ready to set sail!", ["es-es"] = "¡Listo para jugar!", et = "Valmis mängima!", fi = "Valmis pelaamaan!", fr = "Prêt à jouer !",
		he = "מוכן למשחק!", hr = "Spremno za igru!", hu = "Indulhat a játék!", it = "Pronto per giocare!", ja = "プレイの準備ができました！", ko = "플레이 준비 완료!",
		lt = "Paruošta žaisti!", nl = "Klaar om te spelen!", no = "Klar til å spille!", pl = "Gotowe do gry!", ["pt-br"] = "Pronto para jogar!",
		["pt-pt"] = "Pronto para jogar!", ru = "Всё готово к игре!", sk = "Pripravené na hru!", ["sv-se"] = "Redo att spela!", th = "พร้อมเล่นแล้ว!",
		tr = "Oynamaya hazır!", uk = "Усе готово до гри!", vi = "Sẵn sàng chơi!", ["zh-cn"] = "准备就绪！", ["zh-tw"] = "準備就緒！"
	},
	steam_auth = {
		bg = "Удостоверяване чрез Steam...", cs = "Ověřování přes Steam...", da = "Godkender med Steam...", de = "Authentifizierung bei Steam...",
		el = "Έλεγχος ταυτότητας μέσω Steam...", ["en-pt"] = "Showin' yer papers to Steam...", ["es-es"] = "Autenticando con Steam...",
		et = "Steamiga autentimine...", fi = "Todennetaan Steamin kautta...", fr = "Authentification auprès de Steam...", he = "מאמת מול Steam...",
		hr = "Provjera autentičnosti putem Steama...", hu = "Hitelesítés a Steammel...", it = "Autenticazione con Steam...", ja = "Steam で認証中...",
		ko = "Steam 인증 중...", lt = "Tapatybė tikrinama per Steam...", nl = "Authenticeren bij Steam...", no = "Autentiserer med Steam...",
		pl = "Uwierzytelnianie przez Steam...", ["pt-br"] = "Autenticando com a Steam...", ["pt-pt"] = "A autenticar com o Steam...",
		ru = "Проверка подлинности через Steam...", sk = "Overovanie cez Steam...", ["sv-se"] = "Autentiserar med Steam...",
		th = "กำลังยืนยันตัวตนกับ Steam...", tr = "Steam ile kimlik doğrulanıyor...", uk = "Автентифікація через Steam...",
		vi = "Đang xác thực với Steam...", ["zh-cn"] = "正在通过 Steam 进行验证...", ["zh-tw"] = "正在透過 Steam 進行驗證..."
	},
	lua_downloaded = {
		bg = "Изтеглени {a} от {b} Lua файла", cs = "Staženo {a} z {b} souborů Lua", da = "Hentet {a} af {b} Lua-filer",
		de = "{a} von {b} Lua-Dateien heruntergeladen", el = "Λήφθηκαν {a} από {b} αρχεία Lua", ["en-pt"] = "Hauled {a} o' {b} Lua files",
		["es-es"] = "Descargados {a} de {b} archivos Lua", et = "Alla laaditud {a}/{b} Lua faili", fi = "Ladattu {a}/{b} Lua-tiedostoa",
		fr = "{a} fichiers Lua sur {b} téléchargés", he = "הורדו {a} מתוך {b} קבצי Lua", hr = "Preuzeto {a} od {b} Lua datoteka",
		hu = "{a}/{b} Lua-fájl letöltve", it = "Scaricati {a} file Lua su {b}", ja = "Lua ファイルをダウンロード済み: {a}/{b}", ko = "Lua 파일 {b}개 중 {a}개 다운로드됨",
		lt = "Atsisiųsta {a} iš {b} Lua failų", nl = "{a} van {b} Lua-bestanden gedownload", no = "Lastet ned {a} av {b} Lua-filer",
		pl = "Pobrano {a} z {b} plików Lua", ["pt-br"] = "Baixados {a} de {b} arquivos Lua", ["pt-pt"] = "Transferidos {a} de {b} ficheiros Lua",
		ru = "Загружено файлов Lua: {a} из {b}", sk = "Stiahnuté {a} z {b} súborov Lua", ["sv-se"] = "Laddade ner {a} av {b} Lua-filer",
		th = "ดาวน์โหลดไฟล์ Lua แล้ว {a} จาก {b}", tr = "{b} Lua dosyasından {a} tanesi indirildi", uk = "Завантажено файлів Lua: {a} з {b}",
		vi = "Đã tải {a}/{b} tệp Lua", ["zh-cn"] = "已下载 {a}/{b} 个 Lua 文件", ["zh-tw"] = "已下載 {a}/{b} 個 Lua 檔案"
	},
	lua_cache_ok = {
		bg = "Кешът на Lua е актуален", cs = "Mezipaměť Lua je aktuální", da = "Lua-cachen er opdateret", de = "Lua-Cache ist aktuell",
		el = "Η προσωρινή μνήμη Lua είναι ενημερωμένη", ["en-pt"] = "Lua stores be stocked", ["es-es"] = "La caché de Lua está al día",
		et = "Lua vahemälu on ajakohane", fi = "Lua-välimuisti on ajan tasalla", fr = "Le cache Lua est à jour", he = "מטמון ה-Lua מעודכן",
		hr = "Lua predmemorija je ažurna", hu = "A Lua-gyorsítótár naprakész", it = "La cache Lua è aggiornata", ja = "Lua キャッシュは最新です",
		ko = "Lua 캐시가 최신 상태입니다", lt = "Lua talpykla atnaujinta", nl = "Lua-cache is up-to-date", no = "Lua-bufferen er oppdatert",
		pl = "Pamięć podręczna Lua jest aktualna", ["pt-br"] = "O cache Lua está atualizado", ["pt-pt"] = "A cache Lua está atualizada",
		ru = "Кэш Lua актуален", sk = "Vyrovnávacia pamäť Lua je aktuálna", ["sv-se"] = "Lua-cachen är uppdaterad", th = "แคช Lua เป็นปัจจุบันแล้ว",
		tr = "Lua önbelleği güncel", uk = "Кеш Lua актуальний", vi = "Bộ nhớ đệm Lua đã cập nhật", ["zh-cn"] = "Lua 缓存已是最新",
		["zh-tw"] = "Lua 快取已是最新"
	},
	cancel = {
		bg = "Отказ", cs = "Zrušit", da = "Annullér", de = "Abbrechen", el = "Ακύρωση", ["en-pt"] = "Abort", ["es-es"] = "Cancelar", et = "Loobu",
		fi = "Peruuta", fr = "Annuler", he = "ביטול", hr = "Otkaži", hu = "Mégse", it = "Annulla", ja = "キャンセル", ko = "취소", lt = "Atšaukti",
		nl = "Annuleren", no = "Avbryt", pl = "Anuluj", ["pt-br"] = "Cancelar", ["pt-pt"] = "Cancelar", ru = "Отмена", sk = "Zrušiť",
		["sv-se"] = "Avbryt", th = "ยกเลิก", tr = "İptal Et", uk = "Скасувати", vi = "Hủy", ["zh-cn"] = "取消", ["zh-tw"] = "取消"
	},
}

local StatusKeys = {
	["Connecting..."] = "connecting",
	["Starting Lua..."] = "lua_starting",
	["Lua Started!"] = "lua_started",
	["Received all Lua files we needed!"] = "lua_received",
	["Mounting Workshop Addons"] = "ws_mounting",
	["Workshop Complete!"] = "ws_complete",
	["Waiting for Steam Workshop to finish..."] = "ws_waiting",
	["Fetching info about workshop addons..."] = "ws_fetching",
	["Downloading Workshop content"] = "ws_downloading",
	["Loading server cache content..."] = "cache_loading",
	["Loading the map..."] = "map_loading",
	["Starting local server..."] = "local_server",
	["Retrieving string tables..."] = "string_tables",
	["Fully connected!"] = "fully_connected",
	["Ready to play!"] = "ready",
	["Authenticating with Steam..."] = "steam_auth",
	["Lua cache is up to date"] = "lua_cache_ok",
}

local function TranslateKey( key, fallback )

	local t = Translations[ key ]
	if ( !t ) then return fallback end

	local lang = string.lower( GetConVarString( "gmod_language" ) or "" )
	return t[ lang ] or t[ string.match( lang, "^[^%-]+" ) or "" ] or fallback

end

local function TranslateStatus( str )

	local trimmed = string.Trim( str )
	local key = StatusKeys[ trimmed ]
	if ( key ) then return TranslateKey( key, str ) end

	local n = string.match( trimmed, "^Requesting (%d+) Lua files from the server%.%.%.$" )
	if ( n ) then
		return ( string.gsub( TranslateKey( "lua_requesting", str ), "{n}", n ) )
	end

	local a, b = string.match( trimmed, "^Downloaded (%d+) of (%d+) Lua files$" )
	if ( a ) then
		local text = string.gsub( TranslateKey( "lua_downloaded", str ), "{a}", a )
		return ( string.gsub( text, "{b}", b ) )
	end

	return str

end

function PANEL:OnActivate()

	self.LiveBG = VUO_LiveBGClaim()
	if ( self.LiveBG ) then
		VUO_LiveLoading = true
		self:SetMouseInputEnabled( false )
		return
	end

	CallMenu( "if(window.vuoGameState){vuoGameState(true,false);}" )

	self:ShowURL( GetDefaultLoadingHTML() )

	self.NumDownloadables = 0
	self.CheckedSingleplayer = false
	self:ResetProgress()

end

function PANEL:OnDeactivate()

	VUO_LiveLoading = nil
	if ( IsValid( self.HTML ) ) then self.HTML:Remove() end
	if ( IsValid( self.Cancel ) ) then self.Cancel:Remove() end
	self.LoadedURL = nil
	self.NumDownloadables = 0

	if ( !self.LiveBG ) then system.FlashWindow() end
	self.LiveBG = nil

end

function PANEL:OnScreenSizeChanged( oldW, oldH, newW, newH )

	self:InvalidateLayout( true )

end

function PANEL:Think()

	self:CheckForStatusChanges()
	self:CheckDownloadTables()

	if ( !self.CheckedSingleplayer && IsHostingGame() ) then
		local map = GetConVarString( "host_map" )
		map = string.StripExtension( map )

		GameDetails( GetConVarString( "hostname" ), "127.0.0.1", map, 1, 1, "", GetConVarString( "gamemode" ) )
		self.CheckedSingleplayer = true
	end

	if ( !IsValid( self.HTML ) ) then return end

	self:CheckCancel()

	if ( self.HTML:IsLoading() ) then
		self.Injected = false
	elseif ( !self.Injected ) then
		self:InjectProgress()
	end

end

function PANEL:InjectProgress()

	local files = TranslateKey( "files_downloading", "Downloading files..." ):JavascriptSafe()
	local cancel = TranslateKey( "cancel", "Cancel" ):JavascriptSafe()

	self:RunJavascript( LoadingJS )
	self:RunJavascript( BuildStyleJS() )
	self:RunJavascript( CancelJS )
	self:RunJavascript( "window.vuoTxtFiles='" .. files .. "';" )
	self:RunJavascript( "var c=document.getElementById('vuo_cancel');if(c)c.innerText='" .. cancel .. "';" )

	self:ShowStatus( self.LastStatus )
	self:ShowFraction( self.LastFraction )
	if ( self.CountingFiles ) then self:ShowFileCount() end

	self.Injected = true

end

function PANEL:ShowStatus( status )

	self:RunJavascript( "if(window.SetStatusChanged) SetStatusChanged('" .. TranslateStatus( status ):JavascriptSafe() .. "')" )

	local display = status:StartsWith( "Disconnect" ) and "none" or "flex"
	self:RunJavascript( "var d=document.getElementById('vuo_loading');if(d)d.style.display='" .. display .. "';if(window.vuoPlaceCancel)vuoPlaceCancel();" )
	if ( IsValid( self.Cancel ) ) then self.Cancel:SetVisible( display == "flex" ) end

end

function PANEL:ShowFraction( fraction )

	self:RunJavascript( "if(window.SetLoadingFraction) SetLoadingFraction(" .. fraction .. ")" )

end

function PANEL:ShowFileCount()

	local done = math.min( self.NumFilesDone, self.NumFilesNeeded )
	self:RunJavascript( "if(window.vuoSetCount) vuoSetCount(" .. done .. "," .. self.NumFilesNeeded .. ")" )

end

function PANEL:StatusChanged( strStatus )

	self.LastStatus = strStatus

	local fraction = GetStatusFraction( strStatus )
	if ( fraction ) then
		self.LastFraction = fraction
		self:ShowFraction( fraction )
	end

	self:ShowStatus( strStatus )

	if ( self.CountingFiles and ( ( fraction and fraction > 0.25 ) or StatusKeys[ string.Trim( strStatus ) ] ) ) then
		self.CountingFiles = false
		self:RunJavascript( "if(window.vuoSetCount) vuoSetCount(0,0)" )
	end

	local matchedFileName = string.match( strStatus, "%w+/%w+ [-] (.+) is downloading" )
	if ( matchedFileName ) then

		self:RunJavascript( "if ( window.DownloadingFile ) DownloadingFile( '" .. matchedFileName:JavascriptSafe() .. "' )" )
		self:CountFile( matchedFileName )

		return

	end

	local startPos, _ = string.find( strStatus, "Downloading " )
	if ( startPos ) then

		strStatus = string.sub( strStatus, startPos )

		if ( string.EndsWith( strStatus, "via Workshop" ) ) then
			strStatus = string.gsub( strStatus, "' via Workshop", "" )
			strStatus = string.gsub( strStatus, "Downloading '", "" )
		end

		local fileName = string.gsub( strStatus, "Downloading ", "" )

		self:RunJavascript( "if ( window.DownloadingFile ) DownloadingFile( '" .. fileName:JavascriptSafe() .. "' )" )
		self:CountFile( fileName )

		return

	end

end

function PANEL:CountFile( name )

	local key = string.lower( string.Trim( name ) )
	if ( !self.FilesNeeded[ key ] ) then return end

	if ( !self.FilesDone[ key ] ) then
		self.FilesDone[ key ] = true
		self.NumFilesDone = self.NumFilesDone + 1
	end

	self.CountingFiles = true
	self:ShowFileCount()

end

function PANEL:CheckForStatusChanges()

	local str = GetLoadStatus()
	if ( !str ) then return end

	str = string.Trim( str )
	str = string.Trim( str, "\n" )
	str = string.Trim( str, "\t" )

	str = string.gsub( str, "%.bz2", "" )
	str = string.gsub( str, "%.ztmp", "" )
	str = string.gsub( str, "\\", "/" )

	if ( self.OldStatus && self.OldStatus == str ) then return end

	self.OldStatus = str
	self:StatusChanged( str )

end

function PANEL:RefreshDownloadables()

	self.Downloadables = GetDownloadables()
	if ( !self.Downloadables ) then return end

	local iDownloading = 0
	local iFileCount = 0
	for k, v in pairs( self.Downloadables ) do

		v = string.gsub( v, "%.bz2", "" )
		v = string.gsub( v, "%.ztmp", "" )
		v = string.gsub( v, "\\", "/" )

		local iNeeds = self:FileNeedsDownload( v )
		iDownloading = iDownloading + iNeeds
		iFileCount = iFileCount + 1

		if ( iNeeds == 1 ) then
			local key = string.lower( v )
			if ( !self.FilesNeeded[ key ] ) then
				self.FilesNeeded[ key ] = true
				self.NumFilesNeeded = self.NumFilesNeeded + 1
			end
		end

	end

	if ( iDownloading == 0 ) then return end

	self:RunJavascript( "if ( window.SetFilesNeeded ) SetFilesNeeded( " .. iDownloading .. ")" )
	self:RunJavascript( "if ( window.SetFilesTotal ) SetFilesTotal( " .. iFileCount .. ")" )

end

function PANEL:FileNeedsDownload( filename )

	local bExists = file.Exists( filename, "GAME" )
	if ( bExists ) then return 0 end

	return 1

end

function PANEL:CheckDownloadTables()

	local NumDownloadables = NumDownloadables()
	if ( !NumDownloadables ) then return end

	if ( self.NumDownloadables && NumDownloadables == self.NumDownloadables ) then return end

	self.NumDownloadables = NumDownloadables
	self:RefreshDownloadables()

end

local PanelType_Loading = vgui.RegisterTable( PANEL, "EditablePanel" )

local pnlLoading = nil

function GetLoadPanel()

	if ( !IsValid( pnlLoading ) ) then
		pnlLoading = vgui.CreateFromTable( PanelType_Loading )
	end

	return pnlLoading

end

function IsInLoading()

	if ( !IsValid( pnlLoading ) || !IsValid( pnlLoading.HTML ) ) then
		return false
	end

	return true

end

function GameDetails( servername, serverurl, mapname, maxplayers, maxplayers_visible, steamid, gamemode )

	if ( engine.IsPlayingDemo() ) then return end
	if ( VUO_LiveBGActive() ) then return end

	serverurl = serverurl:Replace( "%s", steamid )
	serverurl = serverurl:Replace( "%m", mapname )

	if ( maxplayers > 1 && GetConVar( "cl_enable_loadingurl" ):GetBool() && ( serverurl:StartsWith( "http" ) || serverurl:StartsWith( "asset://" ) ) ) then
		pnlLoading:ShowURL( serverurl, true )
	end

	local niceGamemode = gamemode
	for k, v in pairs( engine.GetGamemodes() ) do
		if ( niceGamemode == v.name ) then
			niceGamemode = v.title
			break
		end
	end

	pnlLoading.JavascriptRun = string.format( [[if ( window.GameDetails ) GameDetails( "%s", "%s", "%s", %i, "%s", "%s", %.2f, "%s", "%s" );]],
		servername:JavascriptSafe(), serverurl:JavascriptSafe(), mapname:JavascriptSafe(), maxplayers_visible, steamid:JavascriptSafe(), gamemode:JavascriptSafe(),
		GetConVarNumber( "snd_musicvolume" ), GetConVarString( "gmod_language" ):JavascriptSafe(), niceGamemode:JavascriptSafe() )

	if ( !file.Exists( "maps/thumb/" .. mapname .. ".png", "GAME" ) ) then
		pnlLoading.JavascriptRun = pnlLoading.JavascriptRun .. "if ( window.vuoHideThumb ) vuoHideThumb();"
	end

end

local MusicFolder = "sound/vuo_music"
local MusicTypes = { "*.mp3", "*.ogg", "*.wav", "*.flac" }

local function GetMusicTracks()

	local tracks, seen = {}, {}
	for _, ext in ipairs( MusicTypes ) do
		for _, fn in ipairs( file.Find( MusicFolder .. "/" .. ext, "GAME" ) or {} ) do
			local key = string.lower( string.StripExtension( fn ) )
			if ( !seen[ key ] ) then
				seen[ key ] = true
				table.insert( tracks, fn )
			end
		end
	end

	table.sort( tracks )

	return tracks

end

local function GetDisplayName( filename )

	return ( string.gsub( string.StripExtension( filename ), "_", " " ) )

end

local function MenuEntry( name, url )

	return "{name:\"" .. name:JavascriptSafe() .. "\",url:\"" .. url:JavascriptSafe() .. "\"}"

end

PushToMenu( "VUO_PushMusic", 1, function()

	if ( !IsValid( pnlMainMenu ) ) then return end

	local tracks = {}
	for _, fn in ipairs( GetMusicTracks() ) do
		table.insert( tracks, MenuEntry( GetDisplayName( fn ), "asset://garrysmod/" .. MusicFolder .. "/" .. fn ) )
	end

	pnlMainMenu:Call( "if(window.vuoSetMusic){vuoSetMusic([" .. table.concat( tracks, "," ) .. "]);}" )

end )

local BackgroundFolder = "materials/vuo_backgrounds"
local BackgroundTypes = { "*.png", "*.jpg", "*.jpeg", "*.webm" }

local function GetDefaultBackgrounds()

	local backgrounds, seen = {}, {}
	for _, ext in ipairs( BackgroundTypes ) do
		for _, fn in ipairs( file.Find( "backgrounds/" .. ext, "MOD" ) or {} ) do
			local key = string.lower( fn )
			if ( !seen[ key ] ) then
				seen[ key ] = true
				table.insert( backgrounds, { name = GetDisplayName( fn ), url = "asset://garrysmod/backgrounds/" .. fn } )
			end
		end
	end

	table.sort( backgrounds, function( a, b ) return a.name < b.name end )

	return backgrounds

end

PushToMenu( "VUO_PushBackgrounds", 1.2, function()

	if ( !IsValid( pnlMainMenu ) ) then return end

	local custom = {}
	for _, fn in ipairs( FindFiles( BackgroundFolder, BackgroundTypes ) ) do
		table.insert( custom, MenuEntry( GetDisplayName( fn ), "asset://garrysmod/" .. BackgroundFolder .. "/" .. fn ) )
	end

	local default = {}
	for _, bg in ipairs( GetDefaultBackgrounds() ) do
		table.insert( default, MenuEntry( bg.name, bg.url ) )
	end

	pnlMainMenu:Call( "if(window.vuoSetBackgrounds){vuoSetBackgrounds([" .. table.concat( custom, "," ) .. "]);}" )
	pnlMainMenu:Call( "if(window.vuoSetDefaultBackgrounds){vuoSetDefaultBackgrounds([" .. table.concat( default, "," ) .. "]);}" )
	pnlMainMenu:Call( "if(window.vuoApplySettings){vuoApplySettings(" .. SettingsToJS( GetRawSettings() or "{}" ) .. ");}" )

end )

function VUO_MapThumbs()

	if ( !IsValid( pnlMainMenu ) ) then return end

	local seen, out = {}, {}
	for _, list in pairs( GetMapList() or {} ) do
		for _, name in ipairs( list ) do
			if ( !seen[ name ] ) then
				seen[ name ] = true
				if ( !file.Exists( "maps/thumb/" .. string.Trim( name ) .. ".png", "GAME" ) ) then
					out[ #out + 1 ] = name
				end
			end
		end
	end

	pnlMainMenu:Call( "if(window.vuoSetNoThumbs){vuoSetNoThumbs(" .. ( util.TableToJSON( out ) or "[]" ) .. ");}" )

end

local function ShowLatest( version )

	if ( !version ) then return end

	CallMenu( "if(window.vuoSetLatest){vuoSetLatest('" .. version .. "');}" )

end

local function FetchBuild( version )

	HTTP( {
		url = "https://raw.githubusercontent.com/qudeowl/vanilla-ui-overhaul/main/build.txt",
		method = "GET",
		success = function( code, body )
			local number, build = string.match( code == 200 and body or "", "^%s*(%d+%.[%d%.]*%d)%s+(%d%d%d%d%d%d%d%d)" )
			if ( number ) then
				CallMenu( "if(window.vuoSetBuild){vuoSetBuild('" .. number .. " " .. build .. "');}" )
			end

			ShowLatest( version or number )
		end,
		failed = function() ShowLatest( version ) end
	} )

end

function VUO_FetchLatest()

	HTTP( {
		url = "https://api.github.com/repos/qudeowl/vanilla-ui-overhaul/releases/latest",
		method = "GET",
		success = function( code, body )
			local tag = code == 200 and string.match( body or "", "\"tag_name\"%s*:%s*\"([^\"]*)\"" )
			FetchBuild( tag and string.match( tag, "%d+%.[%d%.]*%d" ) or nil )
		end,
		failed = function() FetchBuild() end
	} )

end

local BGImages, BGOptions = {}, { swap = 30, anim = "none", fade = true, cssmode = false }
local BGMaterials = {}
local BGIndex, BGPrevious, NextSwap, FadeStart = 1, nil, 0, 0

local function GetBackgroundMaterial( path )

	if ( BGMaterials[ path ] ) then return BGMaterials[ path ] end

	local m = Material( path, "nocull smooth" )
	BGMaterials[ path ] = m
	return m

end

local function CleanPath( p )

	p = tostring( p or "" )
	p = string.gsub( p, "^asset://garrysmod/", "" )
	p = string.gsub( p, "^materials/", "" )
	return p

end

local function SetBackground( data )

	local images = istable( data.on ) and data.on or {}
	local options = istable( data.opts ) and data.opts or {}

	BGImages = {}
	for _, path in ipairs( images ) do
		path = CleanPath( path )
		if ( path != "" ) then table.insert( BGImages, path ) end
	end

	BGOptions.swap = math.max( 2, tonumber( options.swap ) or 30 )
	BGOptions.anim = tostring( options.anim or ( options.zoom and "zoom" or "none" ) )
	BGOptions.cssmode = options.cssmode and true or false
	BGOptions.fade = options.fade != false

	BGIndex = 1
	BGPrevious = nil
	NextSwap = SysTime() + BGOptions.swap

end

function VUO_SetBackground( json )

	SetBackground( util.JSONToTable( json or "{}" ) or {} )

end

local function DrawImage( path, alpha )

	if ( alpha <= 0 ) then return end

	local m = GetBackgroundMaterial( path )
	if ( !m or m:IsError() ) then return end

	surface.SetMaterial( m )
	local w, h = ScrW(), ScrH()
	local now = SysTime()
	local anim = BGOptions.anim
	local s, ox, oy = 1.0, 0, 0
	if ( anim == "zoom" ) then
		s = 1.04 + ( math.sin( now * 0.18 ) * 0.5 + 0.5 ) * 0.08
	elseif ( anim == "pan" ) then
		s = 1.12
		ox = math.sin( now * 0.13 ) * ( w * 0.03 )
		oy = math.cos( now * 0.10 ) * ( h * 0.02 )
	elseif ( anim == "float" ) then
		s = 1.08 + ( math.sin( now * 0.12 ) * 0.5 + 0.5 ) * 0.03
		ox = math.sin( now * 0.09 ) * ( w * 0.018 )
		oy = math.sin( now * 0.07 ) * ( h * 0.018 )
	end

	surface.SetDrawColor( 255, 255, 255, alpha )
	surface.DrawTexturedRectRotated( w * 0.5 + ox, h * 0.5 + oy, w * s, h * s, 0 )

end

local LiveImage = nil
local function GetLiveCoverImage()

	if ( #BGImages > 0 ) then return BGImages[ BGIndex ] or BGImages[ 1 ] end

	if ( !LiveImage ) then
		local files = {}
		for _, ext in ipairs( { "*.jpg", "*.png" } ) do
			for _, fn in ipairs( file.Find( "backgrounds/" .. ext, "GAME" ) or {} ) do files[ #files + 1 ] = fn end
		end

		if ( #files > 0 ) then LiveImage = "../backgrounds/" .. files[ math.random( #files ) ] end
	end

	return LiveImage

end

function VUO_LivePaint()

	local w, h = ScrW(), ScrH()
	surface.SetDrawColor( 0, 0, 0, 255 )
	surface.DrawRect( 0, 0, w, h )
	local p = GetLiveCoverImage()
	if ( p ) then DrawImage( p, 255 ) end
	local dim = VUO_LiveDim()
	surface.SetDrawColor( 0, 0, 0, math.floor( dim * 255 ) )
	surface.DrawRect( 0, 0, w, h )

end

local OldDrawBackground = DrawBackground
local function VUODrawBackground()

	local cover = VUO_LiveCover()
	if ( cover ) then
		local p = cover > 0 and GetLiveCoverImage()
		if ( p ) then DrawImage( p, cover ) end
		return
	end

	if ( IsInGame() or IsInLoading() ) then
		if ( OldDrawBackground ) then OldDrawBackground() end
		return
	end

	if ( BGOptions.cssmode ) then
		surface.SetDrawColor( 0, 0, 0, 255 )
		surface.DrawRect( 0, 0, ScrW(), ScrH() )
		return
	end

	if ( #BGImages == 0 ) then
		if ( VUO_LiveBGEnabled() ) then
			local p = GetLiveCoverImage()
			if ( p ) then DrawImage( p, 255 ) end
			return
		end

		if ( OldDrawBackground ) then OldDrawBackground() end
		return
	end

	local now = SysTime()
	if ( #BGImages > 1 and now >= NextSwap ) then
		BGPrevious = BGIndex
		BGIndex = BGIndex % #BGImages + 1
		NextSwap = now + BGOptions.swap
		FadeStart = now
	end

	local cur = BGImages[ BGIndex ]
	if ( !cur ) then return end

	local t = BGOptions.fade and math.Clamp( ( now - FadeStart ) / 1.2, 0, 1 ) or 1
	if ( BGPrevious and BGImages[ BGPrevious ] and t < 1 ) then
		DrawImage( BGImages[ BGPrevious ], 255 )
		DrawImage( cur, math.floor( t * 255 ) )
	else
		DrawImage( cur, 255 )
		BGPrevious = nil
	end

end

local BGLoaded = false
timer.Create( "VUO_DrawBackground", 1, 0, function()

	if ( DrawBackground != VUODrawBackground ) then
		OldDrawBackground = DrawBackground
		DrawBackground = VUODrawBackground
	end

	if ( BGLoaded ) then return end
	BGLoaded = true

	local cfg = GetSettings()
	if ( !istable( cfg.bgOn ) ) then return end

	SetBackground( {
		on = cfg.bgOn,
		opts = {
			swap = cfg.bgSwap,
			anim = cfg.bganim or "none",
			cssmode = cfg.bgBlurOn and ( tonumber( cfg.bgBlur ) or 0 ) > 0,
			fade = cfg.bgFade
		}
	} )

end )

local SoundFolder = "sound/vuo_sounds"

local function FindSound( name )

	for _, ext in ipairs( { ".wav", ".mp3", ".ogg" } ) do
		if ( file.Exists( SoundFolder .. "/" .. name .. ext, "GAME" ) ) then
			return "\"vuo_sounds/" .. name .. ext .. "\""
		end
	end

	return "null"

end

PushToMenu( "VUO_PushExtras", 1.4, function()

	if ( !IsValid( pnlMainMenu ) ) then return end

	local fonts = {}
	for _, fn in ipairs( FindFiles( FontFolder, FontTypes ) ) do
		table.insert( fonts, MenuEntry( string.StripExtension( fn ), "asset://garrysmod/" .. FontFolder .. "/" .. fn ) )
	end

	local sounds = "hover:" .. FindSound( "hover" ) .. ",click:" .. FindSound( "click" ) .. ",back:" .. FindSound( "back" )

	pnlMainMenu:Call( "if(window.vuoSetFonts){vuoSetFonts([" .. table.concat( fonts, "," ) .. "]);}" )
	pnlMainMenu:Call( "if(window.vuoSetSounds){vuoSetSounds({" .. sounds .. "});}" )

end )

local ProblemsOpen = nil
timer.Create( "VUO_ProblemsOpen", 0.2, 0, function()

	if ( !VUO_IsProblemsOpen ) then return end

	local open = VUO_IsProblemsOpen()
	if ( open == ProblemsOpen ) then return end

	ProblemsOpen = open
	CallMenu( "window.vuoProblemsOpen=" .. tostring( open ) .. ";" )

end )

local MusicAway = false
local NextAwayCall = 0
timer.Create( "VUO_MusicAway", 0.25, 0, function()

	if ( !IsValid( pnlMainMenu ) ) then return end

	local muted = ( tonumber( GetConVarString( "snd_mute_losefocus" ) ) or 0 ) != 0
	local away = muted and isfunction( system.HasFocus ) and !system.HasFocus()
	if ( away == MusicAway and ( !away or SysTime() <= NextAwayCall ) ) then return end

	MusicAway = away
	NextAwayCall = SysTime() + 2
	pnlMainMenu:Call( "if(window.vuoMusicAway){vuoMusicAway(" .. tostring( away ) .. ");}" )

end )

local GameState = nil
timer.Create( "VUO_MusicGameState", 0.25, 0, function()

	if ( !IsValid( pnlMainMenu ) ) then return end

	local state = tostring( IsInLoading() ) .. "," .. tostring( IsInGame() )
	if ( VUO_LiveBGActive() or VUO_LiveBGLeaving() ) then state = "false,false" end
	if ( state == GameState ) then return end

	GameState = state
	pnlMainMenu:Call( "if(window.vuoGameState){vuoGameState(" .. state .. ");}" )

end )

local MenuShown = nil
timer.Create( "VUO_MenuShown", 0.1, 0, function()

	if ( !IsValid( pnlMainMenu ) ) then return end

	local shown = !IsInGame() or gui.IsGameUIVisible()
	if ( shown == MenuShown ) then return end

	MenuShown = shown
	pnlMainMenu:Call( "if(window.vuoSetUiShown){vuoSetUiShown(" .. tostring( shown ) .. ");}" )

end )

CreateConVar( "vuo_sync", "", FCVAR_DONTRECORD )
CreateConVar( "vuo_livebg_map", "", FCVAR_DONTRECORD )

local DefaultLiveMaps = { "gm_construct", "gm_flatgrass" }

local Live = {
	on = false,
	loaded = false,
	marked = false,
	want = "random",
	startedAt = 0,
	pushes = 0,
	pushAt = 0
}

local function SetLiveMap( map )

	RunConsoleCommand( "vuo_livebg_map", map )

end

local function ReadLiveSettings()

	local cfg = GetSettings()

	Live.enabled = cfg.liveBg == true
	Live.want = isstring( cfg.liveBgMap ) and cfg.liveBgMap or "random"
	Live.dim = math.Clamp( tonumber( cfg.dim ) or 0.48, 0, 1 )

end

local function GetLiveMaps()

	local found = file.Find( "maps/*background*.bsp", "GAME" ) or {}
	table.sort( found )

	local maps = {}
	for _, map in ipairs( DefaultLiveMaps ) do
		if ( file.Exists( "maps/" .. map .. ".bsp", "GAME" ) ) then table.insert( maps, map ) end
	end

	for _, fn in ipairs( found ) do
		local map = string.StripExtension( fn )
		if ( !table.HasValue( maps, map ) ) then table.insert( maps, map ) end
	end

	return maps

end

local function GetHL2State()

	local function yes( v ) return v == true or v == 1 end
	for _, g in ipairs( engine.GetGames() or {} ) do
		if ( g.depot == 220 ) then
			if ( yes( g.mounted ) ) then return "ok" end
			if ( yes( g.installed ) ) then return "off" end
			return "none"
		end
	end

	return "none"

end

local function ShowLiveBG( on )

	CallMenu( "if(window.vuoLiveBg){vuoLiveBg(" .. tostring( on ) .. ");}" )

end

local function SetLiveMark( on )

	if ( Live.marked == on ) then return end

	Live.marked = on
	SaveLiveMark( on )

end

local function StopLiveBG()

	Live.on, Live.loaded, Live.hiddenAt = false, false, nil
	SetLiveMark( false )
	SetLiveMap( "" )
	if ( Live.textmsg ) then
		RunConsoleCommand( "cl_showtextmsg", Live.textmsg )
		Live.textmsg = nil
	end

	ShowLiveBG( false )
	if ( IsValid( pnlMainMenu ) ) then pnlMainMenu.IsInGame = nil end

end

local function LeaveLiveBG()

	StopLiveBG()
	Live.leaveUntil = SysTime() + 5
	RunConsoleCommand( "disconnect" )

end

local function StartLiveBG()

	ReadLiveSettings()
	if ( !Live.enabled ) then return end

	local list = GetLiveMaps()
	if ( #list == 0 ) then return end

	local m = Live.want
	if ( !table.HasValue( list, m ) ) then m = list[ math.random( #list ) ] end
	Live.on, Live.loaded, Live.map, Live.startedAt = true, false, m, SysTime()
	SetLiveMap( m )
	SetLiveMark( true )
	if ( !Live.textmsg ) then
		local tm = GetConVarString( "cl_showtextmsg" )
		Live.textmsg = tm != "" and tm or "1"
	end

	RunConsoleCommand( "cl_showtextmsg", "0" )
	RunConsoleCommand( "map_background", m )

end

function VUO_LiveBGActive()

	return Live.on

end

function VUO_LiveBGLeaving()

	return Live.leaveUntil != nil

end

function VUO_LiveBGEnabled()

	return Live.enabled == true

end

function VUO_LiveDim()

	return Live.dim or 0.48

end

local function EndLiveBG()

	if ( !Live.on ) then return end

	StopLiveBG()
	Live.hold = SysTime() + 20

end

function VUO_LiveBGClaim()

	if ( !Live.on ) then return false end
	if ( !Live.loaded or SysTime() - ( Live.loadedAt or 0 ) < 1 ) then return true end

	EndLiveBG()
	return false

end

concommand.Add( "vuo_livebg_off", function()
	Live.enabled = false
	local raw = GetRawSettings()
	if ( raw ) then
		raw = string.gsub( raw, "\"liveBg\"%s*:%s*true", "\"liveBg\":false" )
		cookie.Set( "vuo_settings", raw )
		CallMenu( "if(window.vuoApplySettings){vuoApplySettings(" .. SettingsToJS( raw ) .. ");}" )
	end

	if ( Live.on ) then LeaveLiveBG() end
	print( "Live background is now off." )
end )

hook.Add( "StartGame", "VUO_LiveBG", EndLiveBG )
hook.Add( "ShutDown", "VUO_LiveBG", function()
	if ( ( Live.loaded and Live.fadeAt ) or SysTime() - Live.startedAt < 20 ) then SetLiveMark( false ) end
end )

hook.Add( "GameContentChanged", "VUO_LiveBG", function()
	Live.pushes, Live.pushAt = 0, SysTime() + 0.5
end )

function VUO_LiveCover()

	if ( !Live.on ) then return nil end
	if ( !Live.loaded ) then return 255 end

	local now = SysTime()
	if ( !Live.fadeAt ) then
		if ( Live.frameAt and now - Live.frameAt > 0.1 ) then Live.hitchAt = now end
		Live.frameAt = now
		local since = now - Live.loadedAt
		if ( since < 6 and ( since < 0.4 or now - ( Live.hitchAt or Live.loadedAt ) < 0.7 ) ) then return 255 end

		Live.fadeAt = now
		ShowLiveBG( true )
	end

	local t = math.min( ( now - Live.fadeAt ) / 1.2, 1 )
	return math.floor( ( 1 - t * t * ( 3 - 2 * t ) ) * 255 )

end

function VUO_LiveBGRefresh()

	ReadLiveSettings()
	if ( Live.on and ( !Live.enabled or ( Live.want != "random" and Live.want != Live.map ) ) ) then
		LeaveLiveBG()
	end

	Live.idleSince = SysTime() - 1

end

local function WrapJoinServer()

	if ( Live.joinWrap or !isfunction( JoinServer ) ) then return end

	Live.joinWrap = true
	local join = JoinServer
	function JoinServer( ... )
		if ( !Live.on ) then return join( ... ) end

		local args, tries = { ... }, 0
		StopLiveBG()
		Live.hold = SysTime() + 20
		RunConsoleCommand( "disconnect" )
		local function go()
			tries = tries + 1
			if ( ( IsInGame() or IsInLoading() ) and tries < 50 ) then return timer.Simple( 0.1, go ) end

			join( unpack( args ) )
		end

		timer.Simple( 0.2, go )
	end

end

WrapJoinServer()

local function WrapMenuCall()

	if ( pnlMainMenu.LiveBGWrapped ) then return end

	pnlMainMenu.LiveBGWrapped = true

	local call = pnlMainMenu.Call
	pnlMainMenu.Call = function( self, js )
		if ( ( Live.on or Live.leaveUntil ) and js == "SetInGame( true )" ) then js = "SetInGame( false )" end
		return call( self, js )
	end

	Live.pushes = 0
	Live.pushAt = SysTime() + 1

end

local function PushLiveMaps()

	if ( Live.pushes >= 4 or SysTime() < Live.pushAt ) then return end

	Live.pushes = Live.pushes + 1
	Live.pushAt = SysTime() + 2

	local maps = {}
	for _, map in ipairs( GetLiveMaps() ) do
		table.insert( maps, "\"" .. map:JavascriptSafe() .. "\"" )
	end

	CallMenu( "if(window.vuoSetLiveMaps){vuoSetLiveMaps([" .. table.concat( maps, "," ) .. "],\"" .. GetHL2State() .. "\");}" )

end

timer.Create( "VUO_LiveBG", 0.1, 0, function()

	if ( !IsValid( pnlMainMenu ) ) then return end

	WrapJoinServer()
	WrapMenuCall()
	PushLiveMaps()

	if ( Live.enabled == nil ) then ReadLiveSettings() end

	local loading = IsInLoading()
	local ingame = IsInGame()

	if ( Live.leaveUntil and ( !( ingame or loading ) or SysTime() > Live.leaveUntil ) ) then
		Live.leaveUntil = nil
		pnlMainMenu.IsInGame = nil
	end

	if ( Live.on and IsHostingGame() ) then
		local hm = string.lower( string.StripExtension( GetConVarString( "host_map" ) or "" ) )
		if ( hm != "" and hm != string.lower( Live.map or "" ) ) then StopLiveBG() end
	end

	if ( Live.on and !Live.loaded ) then
		if ( ingame and !loading and !VUO_LiveLoading ) then
			Live.loaded, Live.loadedAt = true, SysTime()
			Live.frameAt, Live.hitchAt, Live.fadeAt = nil, nil, nil
			SetLiveMap( "" )
		elseif ( SysTime() - Live.startedAt > 120 ) then
			StopLiveBG()
		end
	elseif ( Live.on ) then
		if ( loading or !ingame ) then
			StopLiveBG()
		elseif ( !gui.IsGameUIVisible() ) then
			Live.hiddenAt = Live.hiddenAt or SysTime()
			if ( SysTime() - Live.hiddenAt > 0.3 ) then
				Live.hiddenAt = nil
				gui.ActivateGameUI()
			end
		else
			Live.hiddenAt = nil
		end

		if ( Live.marked and Live.fadeAt and SysTime() - Live.fadeAt > 10 ) then SetLiveMark( false ) end
	end

	if ( Live.on ) then return end

	if ( ingame or loading or IsHostingGame() or !Live.enabled or SysTime() < ( Live.hold or 0 ) ) then
		Live.idleSince = nil
		return
	end

	Live.idleSince = Live.idleSince or SysTime()
	if ( SysTime() - Live.idleSince > 1.5 ) then
		Live.idleSince = SysTime() + 30
		StartLiveBG()
	end
end )

timer.Simple( 0, function()
	include( "menu/vuo_skin.lua" )
end )
