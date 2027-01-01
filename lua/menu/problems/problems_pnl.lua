include( "problem_lua.lua" )
include( "problem_generic.lua" )
include( "permissions.lua" )

local THEME = {
	frameBg = Color( 0, 0, 0, 222 ),
	rowBg = Color( 0, 0, 0, 90 ),
	frameBorder = Color( 255, 255, 255, 4 ),
	accent = Color( 17, 148, 240, 220 ),
	secondary = Color( 60, 200, 140, 255 ),
	text = Color( 210, 225, 248, 255 ),
	tab = Color( 125, 139, 165, 255 )
}

local matIcon = Material( "vuo_ui/problems.png", "smooth mips" )

local headerTall = 24
local rowText = Color( 255, 255, 255, 255 )
local noteText = Color( 200, 212, 232, 255 )

local severityColors = {
	[ 0 ] = Color( 217, 217, 217 ),
	[ 1 ] = Color( 255, 200, 0 ),
	[ 2 ] = Color( 255, 64, 0 )
}

local realmColors = {
	menu = Color( 121, 221, 100 ),
	client = Color( 255, 222, 102 ),
	server = Color( 137, 222, 255 )
}

local function LayoutGroup( group, list, extra )

	list:SetVisible( !group.Collapsed )
	list:InvalidateLayout( true )
	list:SizeToChildren( false, true )
	list:SetPos( 0, headerTall )
	list:SetWide( group:GetWide() )

	group:SetTall( group.Collapsed and headerTall or headerTall + list:GetTall() + 6 + extra )

end

local function PaintGroup( group, title, w )

	local col = group:IsHovered() and THEME.accent or THEME.secondary
	local alpha = group.Collapsed and 140 or 217

	draw.SimpleText( title, "DermaDefaultBold", 2, 4, Color( col.r, col.g, col.b, alpha ), TEXT_ALIGN_LEFT, TEXT_ALIGN_TOP )

	surface.SetDrawColor( 232, 238, 247, alpha )
	for i = 0, 10 do
		local d = math.abs( i - 5 )
		surface.DrawRect( w - 14 + i, 8 + ( group.Collapsed and 5 - d or d ), 1, 2 )
	end

end

local function PaintRow( row, w, h )

	draw.RoundedBox( 3, 0, 0, w, h, THEME.rowBg )

	local last = row.Problem and row.Problem.lastOccurence
	local flash = last and 1 - ( SysTime() - last ) or 0
	if ( flash > 0 ) then
		draw.RoundedBox( 3, 0, 0, w, h, Color( 255, 255, 255, 30 * flash ) )
	end

end

local function PaintClose( btn, w, h )

	if ( btn:IsDown() ) then
		surface.SetDrawColor( THEME.secondary )
	elseif ( btn:IsHovered() ) then
		surface.SetDrawColor( THEME.accent.r, THEME.accent.g, THEME.accent.b, 255 )
	else
		surface.SetDrawColor( 180, 185, 195, 160 )
	end

	local x, y = math.floor( w * 0.5 - 4 ), math.floor( h * 0.5 - 4 )
	for i = 0, 8 do
		surface.DrawRect( x + i, y + i, 1, 1 )
		if ( i != 4 ) then surface.DrawRect( x + 8 - i, y + i, 1, 1 ) end
	end

end

local luaRow = vgui.GetControlTable( "LuaProblem" )

luaRow.Paint = function( self, w, h )

	PaintRow( self, w, h )

	local problem = self.Problem
	if ( !problem ) then return end

	local col = realmColors[ problem.realm ] or rowText

	if ( problem.count and problem.count > 0 ) then
		draw.SimpleText( "x" .. problem.count, "DermaDefaultBold", w - 18 - self.CopyBtn:GetWide(), h / 2, col, TEXT_ALIGN_RIGHT, TEXT_ALIGN_CENTER )
	end

	draw.DrawText( problem.text, "DermaDefault", 8, 5, col )

end

local problemRow = vgui.GetControlTable( "GenericProblem" )

problemRow.Paint = function( self, w, h )

	PaintRow( self, w, h )
	if ( !self.Problem ) then return end

	surface.SetDrawColor( severityColors[ self.Problem.severity ] or severityColors[ 0 ] )
	surface.DrawRect( 0, 0, 3, h )

	self.Markup:Draw( 17, 10 )

end

local permissionRow = vgui.GetControlTable( "Permission" )

permissionRow.PerformLayout = function( self, w, h )

	local phrase = "permission." .. self.Permission
	local name = language.GetPhrase( phrase ) .. ( self.IsTemporary and " <color=255,128,0>(TEMPORARY)</color>" or "" )
	local btnW, btnH = self.RemoveBtn:GetSize()

	self.Markup = markup.Parse( "<font=DermaDefaultBold>" .. name .. "</font>\n<font=DermaDefault>" .. language.GetPhrase( phrase .. ".help" ) .. "</font>", w - btnW - 32 )
	self:SetTall( self.Markup:GetHeight() + 14 )
	self.RemoveBtn:SetPos( w - btnW - 8, self:GetTall() / 2 - btnH / 2 )

end

permissionRow.Paint = function( self, w, h )

	PaintRow( self, w, h )
	if ( self.Permission ) then self.Markup:Draw( 8, 7 ) end

end

local luaGroup = vgui.GetControlTable( "LuaProblemGroup" )

luaGroup.PerformLayout = function( self, w, h )

	self.ClearButton:SetPos( w - 44, 2 )

	surface.SetFont( "DermaDefault" )
	local _, textTall = surface.GetTextSize( self:GetExplainerText() )
	local hasButtons = IsValid( self.DisableBtn )

	LayoutGroup( self, self.LuaErrorList, textTall + 5 + ( hasButtons and self.DisableBtn:GetTall() + 5 or 0 ) )

	if ( hasButtons ) then
		local y = headerTall + self.LuaErrorList:GetTall() + 5 + textTall + 5
		self.OpenWSBtn:SetPos( w * 0.25 - self.OpenWSBtn:GetWide() / 2, y )
		self.DisableBtn:SetPos( w * 0.5 - self.DisableBtn:GetWide() / 2, y )
		self.UninstallBtn:SetPos( w * 0.75 - self.UninstallBtn:GetWide() / 2, y )
	end

end

luaGroup.Paint = function( self, w, h )

	PaintGroup( self, self.Title, w )

	draw.DrawText( self:GetExplainerText(), "DermaDefault", w / 2, headerTall + self.LuaErrorList:GetTall() + 5, noteText, TEXT_ALIGN_CENTER )

end

local problemGroup = vgui.GetControlTable( "GenericProblemGroup" )

problemGroup.PerformLayout = function( self, w, h )

	LayoutGroup( self, self.ProblemList, 0 )

end

problemGroup.Paint = function( self, w, h )

	PaintGroup( self, language.GetPhrase( "problem_grp." .. self.Title ), w )

end

local permissionGroup = vgui.GetControlTable( "ServerPermissionsPanel" )

permissionGroup.PerformLayout = function( self, w, h )

	LayoutGroup( self, self.PermissionList, 0 )

end

permissionGroup.Paint = function( self, w, h )

	PaintGroup( self, self.Title, w )

end

local function GetRawSettings()

	local raw = cookie.GetString( "vuo_settings" )
	if ( raw and raw != "" ) then return raw end

	local legacy = file.Read( "vuo_settings.txt", "DATA" )
	if ( legacy and legacy != "" ) then return legacy end

end

local function GetSettings()

	local raw = GetRawSettings()
	local cfg = raw and util.JSONToTable( raw )

	if ( istable( cfg ) ) then return cfg end

end

local function ParseColor( str, fallback )

	if ( !isstring( str ) ) then return fallback end

	local r, g, b = string.match( str, "(%d+)%s*,%s*(%d+)%s*,%s*(%d+)" )
	if ( !r ) then return fallback end

	return { tonumber( r ), tonumber( g ), tonumber( b ) }

end

local function GetAccentColors()

	local cfg = GetSettings() or {}

	return ParseColor( cfg.accentBlue, { 17, 148, 240 } ), ParseColor( cfg.accentGreen, { 60, 200, 140 } )

end

local function GetPanelAlpha()

	local cfg = GetSettings() or {}
	local opacity = tonumber( cfg.panelOp ) or 0
	if ( opacity <= 0 ) then opacity = 0.68 end

	return math.Round( 255 * ( 1 - ( 1 - math.Clamp( opacity, 0.3, 0.95 ) ) ^ 1.8 ) )

end

local function UseCustomSounds()

	local cfg = GetSettings() or {}

	return cfg.customSounds != false

end

local function UseAccentBars()

	local cfg = GetSettings()
	if ( !cfg ) then return false end

	return cfg.hoverStyle != "vanilla" and cfg.hoverBar != false and cfg.menuLayout != "modern"

end

local matBlur = Material( "pp/blurscreen" )
local function DrawBlur( panel, amount )

	if ( !render.UpdateScreenEffectTexture ) then return end
	if ( !render.SupportsPixelShaders_2_0() ) then return end

	pcall( function()
		local x, y = panel:LocalToScreen( 0, 0 )
		surface.SetDrawColor( 255, 255, 255, 255 )
		surface.SetMaterial( matBlur )
		for i = 1, 4 do
			matBlur:SetFloat( "$blur", ( i / 4 ) * ( amount or 8 ) )
			matBlur:Recompute()
			render.UpdateScreenEffectTexture()
			surface.DrawTexturedRect( -x, -y, ScrW(), ScrH() )
		end
	end )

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
		draw.RoundedBox( 3, 0, 0, w, h, Color( 255, 255, 255, 97 ) )
		draw.RoundedBox( 3, 1, 1, w - 2, h - 2, Color( 10, 10, 10, 255 ) )
	end

end

local CornerPixels = {}

local function RoundedOutline( x, y, w, h, r, col )

	local px = CornerPixels[ r ]
	if ( !px ) then
		px = {}
		for cy = 0, r - 1 do
			for cx = 0, r - 1 do
				local d = math.sqrt( ( r - cx - 0.5 ) ^ 2 + ( r - cy - 0.5 ) ^ 2 )
				local a = 1 - math.abs( d - ( r - 0.5 ) )
				if ( a > 0 ) then px[ #px + 1 ] = { cx, cy, a } end
			end
		end

		CornerPixels[ r ] = px
	end

	surface.SetDrawColor( col.r, col.g, col.b, col.a )
	surface.DrawRect( x + r, y, w - r * 2, 1 )
	surface.DrawRect( x + r, y + h - 1, w - r * 2, 1 )
	surface.DrawRect( x, y + r, 1, h - r * 2 )
	surface.DrawRect( x + w - 1, y + r, 1, h - r * 2 )
	for _, p in ipairs( px ) do
		surface.SetDrawColor( col.r, col.g, col.b, col.a * p[3] )
		surface.DrawRect( x + p[1], y + p[2], 1, 1 )
		surface.DrawRect( x + w - 1 - p[1], y + p[2], 1, 1 )
		surface.DrawRect( x + p[1], y + h - 1 - p[2], 1, 1 )
		surface.DrawRect( x + w - 1 - p[1], y + h - 1 - p[2], 1, 1 )
	end

end

local function GetPanelBounds()

	local panelW = 700
	local margin = 25
	local panelH = ( ScrH() - 55 ) - ( margin * 2 )

	local px, py = ScrW() - panelW - margin, margin
	local gap, keepTop, anchorRight = 6, true, true
	if ( istable( VUO_ProblemsBtn ) and #VUO_ProblemsBtn == 4 ) then
		local bl, bt, brr, bb = VUO_ProblemsBtn[1], VUO_ProblemsBtn[2], VUO_ProblemsBtn[3], VUO_ProblemsBtn[4]
		px = brr - panelW
		if ( px < gap ) then
			px = bl
			anchorRight = false
		end

		px = math.Clamp( px, gap, ScrW() - panelW - gap )
		py = bb + gap
		if ( py + panelH > ScrH() - gap ) then
			py = bt - panelH - gap
			keepTop = false
		end

		py = math.Clamp( py, gap, ScrH() - panelH - gap )
	end

	local boxes = {}
	if ( istable( VUO_MenuBoxes ) ) then
		for _, b in ipairs( VUO_MenuBoxes ) do
			if ( istable( b ) and #b == 4 ) then
				boxes[ #boxes + 1 ] = { b[1] - 32, b[2] - 32, b[3] + 32, b[4] + 32 }
			end
		end
	end

	local function IsBlocked( x1, y1, x2, y2 )
		for _, b in ipairs( boxes ) do
			if ( x1 < b[3] and x2 > b[1] and y1 < b[4] and y2 > b[2] ) then return true end
		end

		return false
	end

	if ( IsBlocked( px, py, px + panelW, py + panelH ) ) then
		local minW, minH = 240, 160
		local ax = anchorRight and ( px + panelW ) or px
		local ay = keepTop and py or ( py + panelH )
		local xs, ys = { anchorRight and px or ( px + panelW ) }, { keepTop and ( py + panelH ) or py }
		for _, b in ipairs( boxes ) do
			xs[ #xs + 1 ] = b[1]
			xs[ #xs + 1 ] = b[3]
			ys[ #ys + 1 ] = b[2]
			ys[ #ys + 1 ] = b[4]
		end

		local best, nx, ny, nw, nh = 0
		for _, fx in ipairs( xs ) do
			local x1, x2 = fx, ax
			if ( !anchorRight ) then x1, x2 = ax, fx end
			local w = x2 - x1
			if ( w >= minW and w <= panelW ) then
				for _, fy in ipairs( ys ) do
					local y1, y2 = ay, fy
					if ( !keepTop ) then y1, y2 = fy, ay end
					local h = y2 - y1
					if ( h >= minH and h <= panelH and w * h > best and !IsBlocked( x1, y1, x2, y2 ) ) then
						best, nx, ny, nw, nh = w * h, x1, y1, w, h
					end
				end
			end
		end

		if ( nx ) then px, py, panelW, panelH = nx, ny, nw, nh end
	end

	return px, py, panelW, panelH, keepTop

end

local PANEL = {}

local ActivePanel

function PANEL:Init()

	ActivePanel = self

	local accBlue, accGreen = GetAccentColors()
	local function PrimaryColor( a ) return Color( accBlue[1], accBlue[2], accBlue[3], a ) end
	local function SecondaryColor( a ) return Color( accGreen[1], accGreen[2], accGreen[3], a ) end

	THEME.accent = PrimaryColor( 220 )
	THEME.secondary = SecondaryColor( 255 )
	THEME.frameBg = Color( 0, 0, 0, GetPanelAlpha() )

	local skin = derma.GetNamedSkin( "VUO" )
	if ( skin ) then skin.UpdateAccents() end

	local sndOn = UseCustomSounds()
	local barsOn = UseAccentBars()

	local function PlaySound( f )
		if ( sndOn ) then surface.PlaySound( f ) end
	end

	self.PlaySound = PlaySound

	self:MakePopup()
	self:SetAlpha( 0 )
	PlaySound( "vuo_sounds/menu_accept.wav" )

	self.ErrorPanels = {}
	self.ProblemPanels = {}

	local ProblemsFrame = vgui.Create( "DPanel", self )

	local px, py, panelW, panelH, keepTop = GetPanelBounds()
	self:SetSize( panelW, panelH )
	self.PosX, self.PosY = px, py
	self.SlideY = keepTop and -8 or 8
	self.Fade = { 0, 1, SysTime() }
	self:SetPos( px, py + self.SlideY )
	ProblemsFrame:SetSize( panelW, panelH )
	ProblemsFrame:SetPos( 0, 0 )
	ProblemsFrame.OnRemove = function() self:Remove() end

	ProblemsFrame.Paint = function( frm, w, h )
		DrawBlur( frm, 6 )
		draw.RoundedBox( 4, 0, 0, w, h, THEME.frameBg )
		RoundedOutline( 0, 0, w, h, 4, THEME.frameBorder )

		surface.SetDrawColor( 255, 255, 255, 255 )
		surface.SetMaterial( matIcon )
		surface.DrawTexturedRect( 12, 10, 16, 16 )
		draw.SimpleText( language.GetPhrase( "problems" ), "DermaDefaultBold", 34, 12, Color( 234, 242, 255 ), TEXT_ALIGN_LEFT, TEXT_ALIGN_TOP )

		surface.SetDrawColor( 255, 255, 255, 5 )
		surface.DrawRect( 7, 37, w - 14, 1 )
	end

	local CloseBtn = ProblemsFrame:Add( "DButton" )
	CloseBtn:SetSize( 22, 18 )
	CloseBtn:SetPos( panelW - 30, 9 )
	CloseBtn:SetText( "" )
	CloseBtn.Paint = PaintClose

	CloseBtn.OnCursorEntered = function() PlaySound( "vuo_sounds/menu_focus.wav" ) end
	CloseBtn.DoClick = function() self:FadeRemove() end

	ProblemsFrame:DockPadding( 1, 38, 1, 1 )

	local sheet = vgui.Create( "DPropertySheet", ProblemsFrame )
	sheet:Dock( FILL )
	sheet:SetPadding( 11 )
	sheet.tabScroller:SetOverlap( 0 )
	sheet.tabScroller:DockMargin( 7, 0, 7, 0 )
	self.Tabs = sheet

	sheet.Paint = function( s, w, h )
		if ( barsOn ) then return end

		surface.SetDrawColor( 255, 255, 255, 5 )
		surface.DrawRect( 6, 33, w - 12, 1 )
	end

	local luaErrorWrapper = vgui.Create( "DPanel", ProblemsFrame )
	luaErrorWrapper.Paint = function() end
	luaErrorWrapper:DockPadding( 0, 10, 0, 0 )

	local luaErrorContainer = luaErrorWrapper:Add( "Panel" )
	luaErrorContainer:Dock( FILL )
	luaErrorContainer.Paint = function() end

	local luaErrorList = luaErrorContainer:Add( "DScrollPanel" )
	luaErrorList:Dock( FILL )

	local luaStrictMode = luaErrorContainer:Add( "DCheckBoxLabel" )
	luaStrictMode:Dock( BOTTOM )
	luaStrictMode:SetText( "#lua_strict" )
	luaStrictMode:SetConVar( "lua_strict" )
	luaStrictMode:SetDark( false )
	luaStrictMode:SetTextColor( THEME.text )
	luaStrictMode:SetTall( 22 )
	luaStrictMode.Paint = function() end
	luaStrictMode.OnChange = function( s, val )
		if ( !s.SoundReady ) then return end

		PlaySound( val and "vuo_sounds/menu_accept.wav" or "vuo_sounds/menu_back.wav" )
	end

	timer.Simple( 0.2, function()
		if ( IsValid( luaStrictMode ) ) then luaStrictMode.SoundReady = true end
	end )

	luaStrictMode.PerformLayout = function( s, w, h )
		local children = s:GetChildren()
		for _, child in ipairs( children ) do
			if ( child.ClassName == "DCheckBox" ) then
				local cbSize = 14
				child:SetSize( cbSize, cbSize )
				child:SetPos( 2, math.floor( ( h - cbSize ) / 2 ) )
			elseif ( child.ClassName == "DLabel" ) then
				child:SetPos( 20, 0 )
				child:SetSize( w - 20, h )
			end
		end
	end

	local function StyleCheckbox( lbl )
		if ( !IsValid( lbl ) ) then return end

		for _, child in ipairs( lbl:GetChildren() ) do
			if ( child.ClassName == "DCheckBox" ) then
				child.Paint = function( s, w, h )
					DrawCheckbox( w, h, s:GetChecked(), SecondaryColor( 255 ) )
				end

				return
			end
		end
	end

	timer.Simple( 0, function() StyleCheckbox( luaStrictMode ) end )
	timer.Simple( 0.1, function() StyleCheckbox( luaStrictMode ) end )

	sheet:AddSheet( "#problems.lua_errors", luaErrorWrapper )
	self.LuaErrorList = luaErrorList

	local problemsWrapper = vgui.Create( "DPanel", ProblemsFrame )
	problemsWrapper.Paint = function() end
	problemsWrapper:DockPadding( 0, 10, 0, 0 )
	local problemsList = problemsWrapper:Add( "DScrollPanel" )
	problemsList:Dock( FILL )
	sheet:AddSheet( "#problems.problems", problemsWrapper )
	self.ProblemsList = problemsList

	local permWrapper = vgui.Create( "DPanel", ProblemsFrame )
	permWrapper.Paint = function() end
	permWrapper:DockPadding( 0, 10, 0, 0 )
	local permissionList = permWrapper:Add( "PermissionViewer" )
	permissionList:Dock( FILL )
	permissionList.ParentFrame = self
	sheet:AddSheet( "#permissions.title", permWrapper )

	for _, item in pairs( sheet:GetItems() ) do
		local tab = item.Tab
		tab:SetContentAlignment( 5 )
		item.Panel:SetPos( 11, 34 )

		tab.ApplySchemeSettings = function( s )
			s:SetTextInset( 0, 0 )
			s:SetSize( math.max( math.floor( ( sheet:GetWide() - 14 ) / 3 ), s:GetContentSize() + 16 ), 34 )
			DLabel.ApplySchemeSettings( s )
		end

		tab.OnCursorEntered = function() PlaySound( "vuo_sounds/menu_focus.wav" ) end
		local oldClick = tab.DoClick
		tab.DoClick = function( s )
			PlaySound( "vuo_sounds/menu_accept.wav" )
			if ( oldClick ) then oldClick( s ) end
		end

		tab.Paint = function( s, w, h )
			local isActive = s:GetPropertySheet():GetActiveTab() == s
			local isHovered = s:IsHovered()

			if ( barsOn and isActive ) then
				surface.SetDrawColor( SecondaryColor( 230 ) )
				surface.DrawRect( 0, h - 2, w, 2 )
			end

			if ( tab.SetTextColor ) then
				tab:SetTextColor( isActive and THEME.secondary or isHovered and PrimaryColor( 255 ) or THEME.tab )
			end
		end
	end

end

local function CubicBezier( t, x1, y1, x2, y2 )

	local u = t
	for _ = 1, 8 do
		local iu = 1 - u
		local dx = 3 * iu * iu * x1 + 6 * iu * u * ( x2 - x1 ) + 3 * u * u * ( 1 - x2 )
		if ( dx > 0.000001 ) then
			u = math.Clamp( u - ( 3 * iu * iu * u * x1 + 3 * iu * u * u * x2 + u * u * u - t ) / dx, 0, 1 )
		end
	end

	local iu = 1 - u
	return 3 * iu * iu * u * y1 + 3 * iu * u * u * y2 + u * u * u

end

function PANEL:FadeRemove()

	if ( self.Closing ) then return end

	self.Closing = true
	if ( self.PlaySound ) then self.PlaySound( "vuo_sounds/menu_back.wav" ) end
	self:SetMouseInputEnabled( false )
	self:SetKeyboardInputEnabled( false )
	self.Fade = { self.FadeValue or 1, 0, SysTime() }

end

function PANEL:Think()

	local a = self.Fade
	if ( a ) then
		local closing = self.Closing
		local t = math.Clamp( ( SysTime() - a[3] ) / ( closing and 0.14 or 0.18 ), 0, 1 )
		local e = closing and CubicBezier( t, 0, 0, 0.58, 1 ) or CubicBezier( t, 0.25, 0.1, 0.25, 1 )
		local v = a[1] + ( a[2] - a[1] ) * e
		self.FadeValue = v
		self:SetAlpha( v * 255 )
		if ( self.PosX ) then self:SetPos( self.PosX, self.PosY + ( self.SlideY or -8 ) * ( 1 - v ) ) end
		if ( t >= 1 ) then
			self.Fade = nil
			if ( self.Closing ) then
				self:Remove()
				return
			end
		end
	end
	if ( input.IsKeyDown( KEY_ESCAPE ) and !IsInGame() ) then
		self:FadeRemove()
	end

end

function PANEL:AddEmptyWarning( txt, parent )

	local lab = parent:Add( "DLabel" )
	lab:SetText( txt )
	lab:SetBright( true )
	lab:SetFont( "DermaLarge" )
	lab:SetContentAlignment( 5 )
	lab:Dock( FILL )
	lab.Paint = function( s, w, h )
		s:SetTall( parent:GetTall() )
	end
	return lab

end

local color_background = Color( 0, 0, 0, 0 )
function PANEL:Paint( w, h )
	draw.RoundedBox( 0, 0, 0, w, h, color_background )
end

function PANEL:PerformLayout()

	if ( self.LuaErrorList:GetCanvas():ChildCount() < 1 ) then
		self.NoErrorsLabel = self:AddEmptyWarning( "#problems.no_lua_errors", self.LuaErrorList )
	end
	if ( self.ProblemsList:GetCanvas():ChildCount() < 1 ) then
		self.NoProblemsLabel = self:AddEmptyWarning( "#problems.no_problems", self.ProblemsList )
	end

end

function PANEL:ReceivedError( uid, err )

	if ( IsValid( self.NoErrorsLabel ) ) then self.NoErrorsLabel:Remove() end
	local groupID = err.type or "Other"
	local pnl = self.ErrorPanels[ groupID ]
	if ( !IsValid( pnl ) ) then
		pnl = self.LuaErrorList:Add( "LuaProblemGroup" )
		pnl:SetSkin( "VUO" )
		pnl:SetTitleAndID( err.title, err.addonid, groupID )
		pnl.ClearButton:SetImageVisible( false )
		pnl.ClearButton.Paint = PaintClose
		self.ErrorPanels[ groupID ] = pnl
		local z = 0
		for gid, epnl in SortedPairs( self.ErrorPanels ) do
			epnl:SetZPos( z )
			z = z + 1
		end
		self:InvalidateLayout()
	end
	pnl:ReceivedError( uid, err )

end

function PANEL:ReceivedProblem( uid, prob )

	if ( IsValid( self.NoProblemsLabel ) ) then self.NoProblemsLabel:Remove() end
	local groupID = prob.type or "other"
	local pnl = self.ProblemPanels[ groupID ]
	if ( !IsValid( pnl ) ) then
		pnl = self.ProblemsList:Add( "GenericProblemGroup" )
		pnl:SetSkin( "VUO" )
		pnl:SetGroup( groupID )
		self.ProblemPanels[ groupID ] = pnl
		self:InvalidateLayout()
	end
	pnl:ReceivedProblem( uid, prob )

end

function VUO_IsProblemsOpen()

	return IsValid( ActivePanel ) and ActivePanel:IsVisible()

end

function VUO_CloseProblems()

	if ( IsValid( ActivePanel ) ) then ActivePanel:FadeRemove() end

end

vgui.Register( "ProblemsPanel", PANEL, "EditablePanel" )
