
local function GetSettings()

	local raw = cookie.GetString( "vuo_settings" )
	if ( !raw or raw == "" ) then raw = file.Read( "vuo_settings.txt", "DATA" ) end

	local cfg = raw and util.JSONToTable( raw )

	return istable( cfg ) and cfg or {}

end

local function ParseColor( str, r, g, b )

	if ( isstring( str ) ) then
		local cr, cg, cb = string.match( str, "(%d+)%s*,%s*(%d+)%s*,%s*(%d+)" )
		if ( cr and cg and cb ) then return tonumber( cr ), tonumber( cg ), tonumber( cb ) end
	end

	return r, g, b

end

local Sounds = {
	focus	= { "vuo_sounds/menu_focus.wav", "garrysmod/ui_hover.wav" },
	accept	= { "vuo_sounds/menu_accept.wav", "garrysmod/ui_click.wav" },
	back	= { "vuo_sounds/menu_back.wav", "garrysmod/ui_return.wav" }
}

surface.CreateFont( "VUOWindowText", {
	font		= system.IsWindows() and "Tahoma" or "Roboto",
	size		= 16,
	weight		= 400,
	extended	= true
} )

local cornerRadius = 4
local cornerPixels = {}

for py = 0, cornerRadius - 1 do
	for px = 0, cornerRadius - 1 do
		local d = math.sqrt( ( cornerRadius - px - 0.5 ) ^ 2 + ( cornerRadius - py - 0.5 ) ^ 2 )
		local a = 1 - math.abs( d - ( cornerRadius - 0.5 ) )
		if ( a > 0 ) then table.insert( cornerPixels, { px, py, a } ) end
	end
end

local function RoundedOutline( x, y, w, h, col )

	local r = cornerRadius

	surface.SetDrawColor( col.r, col.g, col.b, col.a )
	surface.DrawRect( x + r, y, w - r * 2, 1 )
	surface.DrawRect( x + r, y + h - 1, w - r * 2, 1 )
	surface.DrawRect( x, y + r, 1, h - r * 2 )
	surface.DrawRect( x + w - 1, y + r, 1, h - r * 2 )

	for _, p in ipairs( cornerPixels ) do
		surface.SetDrawColor( col.r, col.g, col.b, col.a * p[3] )
		surface.DrawRect( x + p[1], y + p[2], 1, 1 )
		surface.DrawRect( x + w - 1 - p[1], y + p[2], 1, 1 )
		surface.DrawRect( x + p[1], y + h - 1 - p[2], 1, 1 )
		surface.DrawRect( x + w - 1 - p[1], y + h - 1 - p[2], 1, 1 )
	end

end

local matCheck = Material( "vuo_ui/check.png", "smooth mips" )

local function DrawCheckbox( w, h, checked, onCol )

	if ( checked ) then
		draw.RoundedBox( 3, 0, 0, w, h, onCol )
		local m = math.floor( w / 14 + 0.5 )
		surface.SetDrawColor( 38, 38, 38, 255 )
		surface.SetMaterial( matCheck )
		surface.DrawTexturedRect( m, m, w - m * 2, h - m * 2 )
	else
		draw.RoundedBox( 3, 0, 0, w, h, Color( 110, 110, 110, 255 ) )
		draw.RoundedBox( 3, 1, 1, w - 2, h - 2, Color( 10, 10, 10, 255 ) )
	end

end

local function GetTheme()

	local cfg = GetSettings()
	local pr, pg, pb = ParseColor( cfg.accentBlue, 17, 148, 240 )
	local sr, sg, sb = ParseColor( cfg.accentGreen, 60, 200, 140 )
	local custom = cfg.customSounds != false

	local t = {
		frame		= Color( 0, 0, 0, 175 ),
		tooltip		= Color( 21, 21, 21, 250 ),
		border		= Color( 255, 255, 255, 2 ),
		title		= Color( 238, 241, 246, 245 ),
		text		= Color( 205, 209, 216, 255 ),
		field		= Color( 26, 26, 26, 255 ),
		button		= Color( 255, 255, 255, 6 ),
		buttonOff	= Color( 255, 255, 255, 2 ),
		primary		= Color( pr, pg, pb, 205 ),
		secondary	= Color( sr, sg, sb, 225 ),
		danger		= Color( 180, 40, 40, 170 ),
		dangerDown	= Color( 140, 30, 30, 200 ),
		buttonText	= Color( 235, 240, 250, 255 ),
		buttonTextOff = Color( 210, 225, 248, 90 ),
		accent		= Color( pr, pg, pb, 255 ),
		check		= Color( sr, sg, sb, 255 )
	}

	t.play = function( kind )
		local s = Sounds[ kind ]
		if ( !s ) then return end

		if ( custom and file.Exists( "sound/" .. s[1], "GAME" ) ) then
			surface.PlaySound( s[1] )
		else
			surface.PlaySound( s[2] )
		end
	end

	return t

end

local function SkinFrame( frame, t )

	frame.VUO = t

	frame.lblTitle:SetFont( "VUOWindowText" )
	frame.lblTitle:SetTextColor( t.title )

	frame.btnMaxim:SetVisible( false )
	frame.btnMinim:SetVisible( false )

	frame.btnClose.Paint = function( s, w, h )
		local c = t.text
		if ( s:IsDown() ) then
			c = t.check
		elseif ( s:IsHovered() ) then
			c = t.accent
		end

		surface.SetDrawColor( c.r, c.g, c.b, c.a )
		local x, y = math.floor( w * 0.5 - 4 ), math.floor( h * 0.5 - 4 )
		for i = 0, 8 do
			surface.DrawRect( x + i, y + i, 1, 1 )
			if ( i != 4 ) then surface.DrawRect( x + 8 - i, y + i, 1, 1 ) end
		end
	end

	local closeEnter = frame.btnClose.OnCursorEntered
	frame.btnClose.OnCursorEntered = function( s )
		if ( closeEnter ) then closeEnter( s ) end
		t.play( "focus" )
	end

	local closeClick = frame.btnClose.DoClick
	frame.btnClose.DoClick = function( s )
		t.play( "back" )
		closeClick( s )
	end

	frame.Paint = function( s, w, h )
		draw.RoundedBox( cornerRadius, 0, 0, w, h, t.frame )
		RoundedOutline( 0, 0, w, h, t.border )
		return true
	end

end

local function LayoutFrame( frame, w )

	frame.lblTitle:SetPos( 14, 7 )
	frame.lblTitle:SetSize( w - 60, 22 )

	frame.btnClose:SetPos( w - 34, 7 )
	frame.btnClose:SetSize( 24, 22 )

end

local function SkinButton( btn, t, hover, down )

	btn:SetFont( "VUOWindowText" )

	btn.Paint = function( s, w, h )
		local col = t.button
		if ( !s:IsEnabled() ) then
			col = t.buttonOff
		elseif ( s:IsDown() ) then
			col = down
		elseif ( s:IsHovered() ) then
			col = hover
		end

		draw.RoundedBox( 4, 0, 0, w, h, col )
	end

	btn.UpdateColours = function( s, skin )
		if ( !s:IsEnabled() ) then return s:SetTextStyleColor( t.buttonTextOff ) end
		return s:SetTextStyleColor( t.buttonText )
	end

	local enter = btn.OnCursorEntered
	btn.OnCursorEntered = function( s )
		if ( enter ) then enter( s ) end
		if ( s:IsEnabled() ) then t.play( "focus" ) end
	end

end

local function AddClickSound( btn, t, kind )

	local click = btn.DoClick
	btn.DoClick = function( s )
		if ( s:IsEnabled() ) then t.play( kind ) end
		click( s )
	end

end

local function SkinCopyButton( btn, t )

	btn:SetText( "" )

	btn.Paint = function( s, w, h )
		local c = s:IsHovered() and t.buttonText or t.text
		local x, y = math.floor( w * 0.5 - 6 ), math.floor( h * 0.5 - 7 )
		surface.SetDrawColor( c.r, c.g, c.b, c.a )
		surface.DrawOutlinedRect( x, y + 3, 9, 11 )
		surface.DrawRect( x + 3, y, 9, 1 )
		surface.DrawRect( x + 11, y + 1, 1, 10 )
		surface.DrawRect( x + 3, y + 1, 1, 1 )
		surface.DrawRect( x + 10, y + 10, 1, 1 )
	end

	local enter = btn.OnCursorEntered
	btn.OnCursorEntered = function( s )
		if ( enter ) then enter( s ) end
		t.play( "focus" )
	end

end

local TOOLTIP = {}

function TOOLTIP:OpenForPanel( panel )

	local frame = panel
	while ( IsValid( frame ) and !frame.VUO ) do frame = frame:GetParent() end

	if ( IsValid( frame ) ) then
		self.VUO = frame.VUO
		self:SetParent( frame )
		self:SetDrawOnTop( false )
		self:SetZPos( 100 )
		self:SetTextColor( frame.VUO.title )
	end

	DTooltip.OpenForPanel( self, panel )

end

function TOOLTIP:PerformLayout()

	local w, h = self:GetContentSize()
	self:SetSize( w + 16, h + 10 )
	self:SetContentAlignment( 5 )

end

function TOOLTIP:PositionTooltip()

	if ( !self.VUO ) then return DTooltip.PositionTooltip( self ) end

	if ( !IsValid( self.TargetPanel ) ) then
		self:Close()
		return
	end

	self:PerformLayout()

	local parent = self:GetParent()
	local w, h = self:GetSize()
	local tx, ty = self.TargetPanel:LocalToScreen( 0, 0 )
	local x, y = parent:ScreenToLocal( tx + self.TargetPanel:GetWide() * 0.5 - w * 0.5, ty - h - 6 )

	self:SetPos( math.Clamp( x, 6, parent:GetWide() - w - 6 ), math.max( y, 6 ) )

end

function TOOLTIP:Paint( w, h )

	if ( !self.VUO ) then return DTooltip.Paint( self, w, h ) end

	self:PositionTooltip()
	draw.RoundedBox( cornerRadius, 0, 0, w, h, self.VUO.tooltip )
	RoundedOutline( 0, 0, w, h, self.VUO.border )

end

vgui.Register( "VUOTooltip", TOOLTIP, "DTooltip" )

local PANEL_Browser = {}

PANEL_Browser.Base = "DFrame"

function PANEL_Browser:Init()

	self.HTML = vgui.Create( "HTML", self )

	if ( !self.HTML ) then
		print( "SteamOverlayReplace: Failed to create HTML element" )
		self:Remove()
		return
	end

	self.HTML:Dock( FILL )

	self:SetTitle( "#openurl.overlay_replacement_title" )
	self:SetSize( ScrW() * 0.75, ScrH() * 0.75 )
	self:SetSizable( true )

	SkinFrame( self, GetTheme() )
	self:DockPadding( 6, 38, 6, 6 )

	self:Center()
	self:MakePopup()

end

function PANEL_Browser:PerformLayout( w, h )

	DFrame.PerformLayout( self, w, h )
	LayoutFrame( self, w or self:GetWide() )

end

function PANEL_Browser:SetURL( url )

	self.HTML:OpenURL( url )

end

function GMOD_OpenURLNoOverlay( url )

	local BrowserInst = vgui.CreateFromTable( PANEL_Browser )
	BrowserInst:SetURL( url )

	timer.Simple( 0, function()
		if ( !gui.IsGameUIVisible() ) then gui.ActivateGameUI() end
	end )

end

local RememberedDenials = {}

local PANEL = {}

PANEL.Base = "DFrame"

function PANEL:Init()

	local t = GetTheme()

	self.Type = "openurl"

	self:SetTitle( "#openurl.title" )

	self.Garble = vgui.Create( "DLabel", self )
	self.Garble:SetText( "#openurl.text" )
	self.Garble:SetFont( "VUOWindowText" )
	self.Garble:SetTextColor( t.text )
	self.Garble:SetContentAlignment( 7 )
	self.Garble:SetWrap( true )
	self.Garble:SetAutoStretchVertical( true )
	self.Garble:Dock( TOP )

	self.URLBox = vgui.Create( "Panel", self )
	self.URLBox:Dock( TOP )
	self.URLBox:DockMargin( 0, 8, 0, 0 )
	self.URLBox:DockPadding( 5, 0, 0, 0 )
	self.URLBox:SetTall( 26 )
	self.URLBox.Paint = function( s, w, h )
		draw.RoundedBox( cornerRadius, 0, 0, w, h, t.field )
	end

	self.URLCopyBtn = vgui.Create( "DButton", self.URLBox )
	self.URLCopyBtn:SetTooltip( "#spawnmenu.menu.copy" )
	self.URLCopyBtn:SetTooltipPanelOverride( "VUOTooltip" )
	self.URLCopyBtn:Dock( RIGHT )
	self.URLCopyBtn:SetWide( 28 )
	self.URLCopyBtn.DoClick = function()
		t.play( "accept" )
		SetClipboardText( self.URL:GetText() )
	end
	SkinCopyButton( self.URLCopyBtn, t )

	self.URL = vgui.Create( "DTextEntry", self.URLBox )
	self.URL:SetEnabled( false )
	self.URL:SetFont( "VUOWindowText" )
	self.URL:Dock( FILL )
	self.URL.Paint = function( s, w, h )
		s:DrawTextEntryText( t.title, t.accent, t.title )
	end

	self.CustomBox = vgui.Create( "Panel", self )
	self.CustomBox:Dock( TOP )
	self.CustomBox:DockMargin( 0, 8, 0, 0 )
	self.CustomBox:DockPadding( 8, 6, 8, 6 )
	self.CustomBox:SetVisible( false )
	self.CustomBox.PerformLayout = function( s )
		s:SetTall( self.CustomPanel:GetTall() + 12 )
	end
	self.CustomBox.Paint = function( s, w, h )
		local c = self.CustomPanel.Color
		if ( c.a == 0 ) then return end

		draw.RoundedBox( cornerRadius, 0, 0, w, h, Color( c.r, c.g, c.b, 6 ) )
	end

	self.CustomPanel = vgui.Create( "DLabel", self.CustomBox )
	self.CustomPanel:SetFont( "VUOWindowText" )
	self.CustomPanel:SetTextColor( t.title )
	self.CustomPanel:SetContentAlignment( 7 )
	self.CustomPanel:SetWrap( true )
	self.CustomPanel:SetAutoStretchVertical( true )
	self.CustomPanel:Dock( TOP )
	self.CustomPanel.Color = Color( 0, 0, 0, 0 )

	self.Buttons = vgui.Create( "Panel", self )
	self.Buttons:Dock( TOP )
	self.Buttons:DockMargin( 0, 8, 0, 0 )
	self.Buttons:DockPadding( 0, 0, 0, 12 )
	self.Buttons:SetTall( 38 )

	self.Disconnect = vgui.Create( "DButton", self.Buttons )
	self.Disconnect:SetText( "#openurl.disconnect" )
	self.Disconnect.DoClick = function() self:DoNope() RunConsoleCommand( "disconnect" ) end
	self.Disconnect:Dock( LEFT )
	SkinButton( self.Disconnect, t, t.danger, t.dangerDown )
	self.Disconnect:SizeToContentsX( 24 )

	self.Nope = vgui.Create( "DButton", self.Buttons )
	self.Nope:SetText( "#openurl.nope" )
	self.Nope.DoClick = function() self:DoNope() end
	self.Nope:DockMargin( 0, 0, 0, 0 )
	self.Nope:Dock( RIGHT )
	SkinButton( self.Nope, t, t.primary, t.secondary )
	self.Nope:SizeToContentsX( 24 )
	self.Nope:SetWide( math.max( self.Nope:GetWide(), 80 ) )

	self.Yes = vgui.Create( "DButton", self.Buttons )
	self.Yes:SetText( "#openurl.yes" )
	self.Yes.DoClick = function() self:DoYes() end
	self.Yes:DockMargin( 0, 0, 6, 0 )
	self.Yes:Dock( RIGHT )
	SkinButton( self.Yes, t, t.primary, t.secondary )
	self.Yes:SizeToContentsX( 24 )
	self.Yes:SetWide( math.max( self.Yes:GetWide(), 80 ) )

	self.YesPerma = vgui.Create( "DCheckBoxLabel", self )
	self.YesPerma:SetText( "#openurl.yes_remember" )
	self.YesPerma:SetFont( "VUOWindowText" )
	self.YesPerma:SetTextColor( t.text )
	self.YesPerma:DockMargin( 0, 8, 0, 0 )
	self.YesPerma:Dock( TOP )
	self.YesPerma:SetTall( 18 )
	self.YesPerma:SetVisible( false )
	self.YesPerma.Button.Paint = function( s, w, h )
		DrawCheckbox( w, h, s:GetChecked(), t.check )
	end

	self.YesPerma.OnChange = function( s, val ) t.play( val and "accept" or "back" ) end

	self.Garble:SetZPos( 1 )
	self.URLBox:SetZPos( 2 )
	self.CustomBox:SetZPos( 3 )
	self.YesPerma:SetZPos( 4 )
	self.Buttons:SetZPos( 5 )

	AddClickSound( self.Nope, t, "back" )
	AddClickSound( self.Yes, t, "accept" )
	AddClickSound( self.Disconnect, t, "back" )

	SkinFrame( self, t )
	self:DockPadding( 14, 32, 14, 0 )

	self:SetSize( 480, 128 )
	self:Center()
	self:MakePopup()
	self:DoModal()

	self:SetAlpha( 0 )
	self:AlphaTo( 255, 0.2, 0 )

	hook.Add( "Think", self, self.AlwaysThink )

	if ( !IsInGame() ) then self.Disconnect:SetVisible( false ) end

end

function PANEL:LoadServerInfo()

	self.CustomBox:SetVisible( true )
	self.CustomPanel:SetText( "#askconnect.loading" )

	serverlist.PingServer( self:GetURL(), function( ping, name, desc, map, players, maxplayers, bot, pass, lp, ip, gamemode )
		if ( !IsValid( self ) ) then return end

		if ( !ping ) then
			self.CustomPanel.Color = Color( 200, 50, 50 )
			self.CustomPanel:SetText( "#askconnect.no_response" )
		else
			self.CustomPanel:SetText( string.format( "%s\n%i/%i players | %s | %s | %ims", name, players, maxplayers, map, desc, ping ) )
		end
	end )

end

function PANEL:DisplayPermissionInfo()

	self.CustomPanel.Color = Color( 200, 200, 200 )
	self.CustomBox:SetVisible( true )
	self.CustomPanel:SetDark( true )
	self.CustomPanel:SetText( language.GetPhrase( "permission." .. self:GetURL() ) .. "\n" .. language.GetPhrase( "permission." .. self:GetURL() .. ".help" ) )

end

function PANEL:AlwaysThink()

	if ( SysTime() - self.StartTime > 0.1 and self.Type == "askconnect" and !self.CustomBox:IsVisible() ) then
		self:LoadServerInfo()
	end

	if ( self.StartTime + 1 > SysTime() ) then
		return
	end

	if ( !self.Yes:IsEnabled() ) then
		self.Yes:SetEnabled( true )
	end

	if ( !gui.IsGameUIVisible() ) then
		self:Remove()
	end

end

function PANEL:PerformLayout( w, h )

	DFrame.PerformLayout( self, w, h )
	LayoutFrame( self, w or self:GetWide() )

	self:SizeToChildren( false, true )

end

function PANEL:SetURL( url )

	self.URL:SetText( url )

	self.StartTime = SysTime()
	self.Yes:SetEnabled( false )
	self.CustomBox:SetVisible( false )
	self.CustomPanel.Color = Color( 0, 0, 0, 0 )
	self:InvalidateLayout()

	if ( self.Type == "permission" ) then
		self:DisplayPermissionInfo()
	end

end

function PANEL:GetURL()

	return self.URL:GetText()

end

function PANEL:DoNope()

	self:Remove()
	gui.HideGameUI()

	local remember = self.YesPerma:GetChecked()
	if ( remember ) then
		RememberedDenials[ self.uniquePermID ] = true
	end

end

function PANEL:DoYes()

	if ( self.StartTime + 1 > SysTime() ) then
		return
	end

	local saveYes = self.YesPerma:GetChecked()
	self:DoYesAction( !saveYes )
	self:Remove()
	gui.HideGameUI()

end

function PANEL:DoYesAction( bSessionOnly )

	if ( self.Type == "openurl" ) then
		gui.OpenURL( self.URL:GetText() )
	elseif ( self.Type == "askconnect" ) then
		permissions.Grant( "connect", bSessionOnly )
		permissions.Connect( self.URL:GetText() )
	elseif ( self.Type == "permission" ) then
		permissions.Grant( self.URL:GetText(), bSessionOnly )
	else
		ErrorNoHaltWithStack( "Unhandled confirmation type '" .. tostring( self.Type ) .. "'!" )
	end

end

function PANEL:SetType( t )

	self.Type = t

	self:SetTitle( "#" .. t .. ".title" )
	self.Garble:SetText( "#" .. t .. ".text" )

	if ( self.Type == "permission" or self.Type == "askconnect" ) then
		self.YesPerma:SetVisible( true )
	end

end

local PanelInst = nil
local function OpenConfirmationDialog( address, confirm_type )

	local permID = tostring( confirm_type ) .. "|" .. tostring( address ) .. "|" .. tostring( engine.CurrentServerAddress() )
	if ( RememberedDenials[ permID ] ) then
		print( "Ignoring request for denied permission " .. tostring( confirm_type ) .. " to " .. tostring( address ) )
		return
	end

	if ( IsValid( PanelInst ) and PanelInst:GetURL() == address ) then return end

	if ( !IsValid( PanelInst ) ) then PanelInst = vgui.CreateFromTable( PANEL ) end

	PanelInst.uniquePermID = permID
	PanelInst:SetType( confirm_type )
	PanelInst:SetURL( address )

	timer.Simple( 0, function()
		if ( !gui.IsGameUIVisible() ) then gui.ActivateGameUI() end
	end )

end

function RequestOpenURL( url )

	OpenConfirmationDialog( url, "openurl" )

end
function RequestConnectToServer( serverip )

	if ( permissions.IsGranted( "connect" ) ) then
		permissions.Connect( serverip )
	else
		OpenConfirmationDialog( serverip, "askconnect" )
	end

end
function RequestPermission( perm )

	OpenConfirmationDialog( perm, "permission" )

end
