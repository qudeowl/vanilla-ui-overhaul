include( "problem_lua.lua" )
include( "problem_generic.lua" )
include( "permissions.lua" )

local THEME = {

	frameBg      = Color( 0,   0,   0,   173 ),

	contentBg    = Color( 0,   0,   0,   100 ),

	tabBarBg     = Color( 0,   0,   0,   140 ),

	frameBorder  = Color( 255, 255, 255, 4   ),

	tabActive    = Color( 17,  148, 240, 35  ),

	tabInactive  = Color( 0,   0,   0,   0   ),

	tabHover     = Color( 255, 255, 255, 15  ),

	accent       = Color( 17,  148, 240, 220 ),

	text         = Color( 210, 225, 248, 255 ),

	closeHover   = Color( 180, 40,  40,  180 ),

	titleBg      = Color( 17,  148, 240, 25  ),
}

local function nfSettingsRaw()
	local raw = cookie and cookie.GetString( "vuo_settings" )
	if ( isstring( raw ) and raw ~= "" ) then return raw end
	local ok, legacy = pcall( file.Read, "vuo_settings.txt", "DATA" )
	if ( ok and isstring( legacy ) and legacy ~= "" ) then return legacy end
end

local function nfReadAccents()
	local blue  = { 17, 148, 240 }
	local green = { 60, 200, 140 }
	local function parse( str, fallback )
		if ( !isstring( str ) ) then return fallback end
		local r, g, b = string.match( str, "(%d+)%s*,%s*(%d+)%s*,%s*(%d+)" )
		if ( r and g and b ) then return { tonumber( r ), tonumber( g ), tonumber( b ) } end
		return fallback
	end
	local raw = nfSettingsRaw()
	if ( raw ) then
		local cfg = util.JSONToTable( raw )
		if ( cfg ) then
			blue  = parse( cfg.accentBlue,  blue )
			green = parse( cfg.accentGreen, green )
		end
	end
	return blue, green
end

local function nfCustomSounds()
	local raw = nfSettingsRaw()
	if ( raw ) then
		local cfg = util.JSONToTable( raw )
		if ( cfg and cfg.customSounds ~= nil ) then return cfg.customSounds and true or false end
	end
	return true
end

local function nfAccentBars()
	local raw = nfSettingsRaw()
	local cfg = raw and util.JSONToTable( raw )
	if ( !istable( cfg ) ) then return false end
	return cfg.hoverStyle ~= "vanilla" and cfg.hoverBar ~= false and cfg.menuLayout ~= "modern"
end

local blurMat = Material( "pp/blurscreen" )
local function DrawBlur( panel, amount )

	if ( !render.UpdateScreenEffectTexture ) then return end
	if ( !render.SupportsPixelShaders_2_0() ) then return end
	local ok = pcall( function()
		local x, y = panel:LocalToScreen( 0, 0 )
		surface.SetDrawColor( 255, 255, 255, 255 )
		surface.SetMaterial( blurMat )
		for i = 1, 4 do
			blurMat:SetFloat( "$blur", ( i / 4 ) * ( amount or 8 ) )
			blurMat:Recompute()
			render.UpdateScreenEffectTexture()
			surface.DrawTexturedRect( -x, -y, ScrW(), ScrH() )
		end
	end )

end

local nfCheckMat = Material( "vuo_ui/check.png", "smooth mips" )

local function nfDrawCheckbox( w, h, checked, onCol )
	if ( checked ) then
		draw.RoundedBox( 3, 0, 0, w, h, onCol )
		local m = math.floor( w / 14 + 0.5 )
		surface.SetDrawColor( 255, 255, 255, 255 )
		surface.SetMaterial( nfCheckMat )
		surface.DrawTexturedRect( m, m, w - m * 2, h - m * 2 )
	else
		draw.RoundedBox( 3, 0, 0, w, h, Color( 255, 255, 255, 97 ) )
		draw.RoundedBox( 3, 1, 1, w - 2, h - 2, Color( 10, 10, 10, 255 ) )
	end
end

local nfCorners = {}

local function nfOutline( x, y, w, h, r, col )
	local px = nfCorners[ r ]
	if ( !px ) then
		px = {}
		for cy = 0, r - 1 do
			for cx = 0, r - 1 do
				local d = math.sqrt( ( r - cx - 0.5 ) ^ 2 + ( r - cy - 0.5 ) ^ 2 )
				local a = 1 - math.abs( d - ( r - 0.5 ) )
				if ( a > 0 ) then px[ #px + 1 ] = { cx, cy, a } end
			end
		end
		nfCorners[ r ] = px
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

local PANEL = {}

local nfActivePanel

function PANEL:Init()

	nfActivePanel = self
	local accBlue, accGreen = nfReadAccents()
	local function PRIMARY( a )   return Color( accBlue[1],  accBlue[2],  accBlue[3],  a ) end
	local function SECONDARY( a ) return Color( accGreen[1], accGreen[2], accGreen[3], a ) end
	THEME.tabActive = PRIMARY( 35 )
	THEME.accent    = PRIMARY( 220 )
	THEME.titleBg   = PRIMARY( 25 )

	local sndOn = nfCustomSounds()
	local barsOn = nfAccentBars()
	local function nfPlay( f ) if ( sndOn ) then surface.PlaySound( f ) end end
	self._nfPlay = nfPlay

	self:MakePopup()
	self:SetAlpha( 0 )
	nfPlay( "vuo_sounds/menu_accept.wav" )

	self.ErrorPanels  = {}
	self.ProblemPanels = {}

	local ProblemsFrame = vgui.Create( "DPanel", self )

	local panelW = 700
	local margin = 25
	local panelH = ( ScrH() - 55 ) - ( margin * 2 )

	local px, py = ScrW() - panelW - margin, margin
	local gap, keepTop, anchorRight = 6, true, true
	if ( istable( VUO_ProblemsBtn ) and #VUO_ProblemsBtn == 4 ) then
		local bl, bt, brr, bb = VUO_ProblemsBtn[1], VUO_ProblemsBtn[2], VUO_ProblemsBtn[3], VUO_ProblemsBtn[4]
		px = brr - panelW
		if ( px < gap ) then px = bl; anchorRight = false end
		px = math.Clamp( px, gap, ScrW() - panelW - gap )
		py = bb + gap
		if ( py + panelH > ScrH() - gap ) then py = bt - panelH - gap; keepTop = false end
		py = math.Clamp( py, gap, ScrH() - panelH - gap )
	end
	local boxes = {}
	if ( istable( VUO_MenuBoxes ) ) then
		for _, b in ipairs( VUO_MenuBoxes ) do
			if ( istable( b ) and #b == 4 ) then boxes[ #boxes + 1 ] = { b[1] - 32, b[2] - 32, b[3] + 32, b[4] + 32 } end
		end
	end
	local function blocked( x1, y1, x2, y2 )
		for _, b in ipairs( boxes ) do
			if ( x1 < b[3] and x2 > b[1] and y1 < b[4] and y2 > b[2] ) then return true end
		end
		return false
	end
	if ( blocked( px, py, px + panelW, py + panelH ) ) then
		local minW, minH = 240, 160
		local ax = anchorRight and ( px + panelW ) or px
		local ay = keepTop and py or ( py + panelH )
		local xs, ys = { anchorRight and px or ( px + panelW ) }, { keepTop and ( py + panelH ) or py }
		for _, b in ipairs( boxes ) do
			xs[ #xs + 1 ] = b[1]; xs[ #xs + 1 ] = b[3]
			ys[ #ys + 1 ] = b[2]; ys[ #ys + 1 ] = b[4]
		end
		local best, nx, ny, nw, nh = 0
		for _, fx in ipairs( xs ) do
			local x1, x2 = fx, ax
			if ( not anchorRight ) then x1, x2 = ax, fx end
			local w = x2 - x1
			if ( w >= minW and w <= panelW ) then
				for _, fy in ipairs( ys ) do
					local y1, y2 = ay, fy
					if ( not keepTop ) then y1, y2 = fy, ay end
					local h = y2 - y1
					if ( h >= minH and h <= panelH and w * h > best and not blocked( x1, y1, x2, y2 ) ) then
						best, nx, ny, nw, nh = w * h, x1, y1, w, h
					end
				end
			end
		end
		if ( nx ) then px, py, panelW, panelH = nx, ny, nw, nh end
	end
	self:SetSize( panelW, panelH )
	self._nfX, self._nfY = px, py
	self._nfDy = keepTop and -8 or 8
	self._nfAnim = { 0, 1, SysTime() }
	self:SetPos( px, py + self._nfDy )
	ProblemsFrame:SetSize( panelW, panelH )
	ProblemsFrame:SetPos( 0, 0 )
	ProblemsFrame.OnRemove = function() self:Remove() end

	ProblemsFrame.Paint = function( frm, w, h )
		DrawBlur( frm, 6 )
		draw.RoundedBox( 4, 0, 0, w, h, THEME.frameBg )
		nfOutline( 0, 0, w, h, 4, THEME.frameBorder )

		draw.SimpleText( "Problems", "DermaDefault", 10, 8, Color(180, 185, 195, 140), TEXT_ALIGN_LEFT, TEXT_ALIGN_TOP )
	end

	local CloseBtn = ProblemsFrame:Add( "DButton" )
	CloseBtn:SetSize( 22, 18 )
	CloseBtn:SetPos( panelW - 26, 4 )
	CloseBtn:SetText( "✕" )
	CloseBtn:SetFont( "DermaDefault" )
	CloseBtn:SetTextColor( Color( 180, 185, 195, 160 ) )
	CloseBtn.Paint = function( s, w, h )
		if s:IsHovered() then
			draw.RoundedBox( 3, 0, 0, w, h, THEME.closeHover )
			s:SetTextColor( Color( 255, 255, 255, 255 ) )
		else
			s:SetTextColor( Color( 180, 185, 195, 160 ) )
		end
	end
	CloseBtn.OnCursorEntered = function() nfPlay( "vuo_sounds/menu_focus.wav" ) end
	CloseBtn.DoClick = function() self:FadeRemove() end

	ProblemsFrame:DockPadding( 8, 34, 8, 8 )

	local sheet = vgui.Create( "DPropertySheet", ProblemsFrame )
	sheet:Dock( FILL )
	self.Tabs = sheet

	sheet.Paint = function( s, w, h )
		draw.RoundedBoxEx( 4, 0, 22, w, h - 22, THEME.contentBg, false, false, true, true )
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
		if ( !s._nfSndReady ) then return end
		nfPlay( val and "vuo_sounds/menu_accept.wav" or "vuo_sounds/menu_back.wav" )
	end
	timer.Simple( 0.2, function() if ( IsValid( luaStrictMode ) ) then luaStrictMode._nfSndReady = true end end )

	luaStrictMode.PerformLayout = function( s, w, h )
		local children = s:GetChildren()
		for _, child in ipairs( children ) do
			if child.ClassName == "DCheckBox" then
				local cbSize = 14
				child:SetSize( cbSize, cbSize )
				child:SetPos( 2, math.floor((h - cbSize) / 2) )
			elseif child.ClassName == "DLabel" then
				child:SetPos( 20, 0 )
				child:SetSize( w - 20, h )
			end
		end
	end

	local function styleCheckbox( lbl )
		if not IsValid( lbl ) then return end
		for _, child in ipairs( lbl:GetChildren() ) do
			if child.ClassName == "DCheckBox" then
				child.Paint = function( s, w, h )
					nfDrawCheckbox( w, h, s:GetChecked(), SECONDARY( 255 ) )
				end
				return
			end
		end
	end
	timer.Simple( 0,   function() styleCheckbox( luaStrictMode ) end )
	timer.Simple( 0.1, function() styleCheckbox( luaStrictMode ) end )

	sheet:AddSheet( "#problems.lua_errors", luaErrorWrapper, "icon16/error.png" )
	self.LuaErrorList = luaErrorList

	local problemsWrapper = vgui.Create( "DPanel", ProblemsFrame )
	problemsWrapper.Paint = function() end
	problemsWrapper:DockPadding( 0, 10, 0, 0 )
	local problemsList = problemsWrapper:Add( "DScrollPanel" )
	problemsList:Dock( FILL )
	sheet:AddSheet( "#problems.problems", problemsWrapper, "icon16/tick.png" )
	self.ProblemsList = problemsList

	local permWrapper = vgui.Create( "DPanel", ProblemsFrame )
	permWrapper.Paint = function() end
	permWrapper:DockPadding( 0, 10, 0, 0 )
	local permissionList = permWrapper:Add( "PermissionViewer" )
	permissionList:Dock( FILL )
	permissionList.ParentFrame = self
	sheet:AddSheet( "#permissions.title", permWrapper, "icon16/lock.png" )

	for _, item in pairs( sheet:GetItems() ) do
		local tab = item.Tab
		tab:SetHeight( 22 )

		tab.OnCursorEntered = function() nfPlay( "vuo_sounds/menu_focus.wav" ) end
		local _nfOldDo = tab.DoClick
		tab.DoClick = function( s ) nfPlay( "vuo_sounds/menu_accept.wav" ) if ( _nfOldDo ) then _nfOldDo( s ) end end

		tab.Paint = function( s, w, h )
			local isActive  = s:GetPropertySheet():GetActiveTab() == s
			local isHovered = s:IsHovered()

			if barsOn and isActive then
				surface.SetDrawColor( SECONDARY( 235 ) )
				surface.DrawRect( 6, h - 2, w - 12, 2 )
			elseif barsOn and isHovered then
				surface.SetDrawColor( THEME.accent.r, THEME.accent.g, THEME.accent.b, 200 )
				surface.DrawRect( 6, h - 2, w - 12, 2 )
			end
			if tab.SetTextColor then
				tab:SetTextColor( isActive and SECONDARY( 255 ) or THEME.text )
			end
		end
	end

end

local function nfBezier( t, x1, y1, x2, y2 )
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
	if ( self._nfClosing ) then return end
	self._nfClosing = true
	if ( self._nfPlay ) then self._nfPlay( "vuo_sounds/menu_back.wav" ) end
	self:SetMouseInputEnabled( false )
	self:SetKeyboardInputEnabled( false )
	self._nfAnim = { self._nfV or 1, 0, SysTime() }
end

function PANEL:Think()
	local a = self._nfAnim
	if ( a ) then
		local closing = self._nfClosing
		local t = math.Clamp( ( SysTime() - a[3] ) / ( closing and 0.14 or 0.18 ), 0, 1 )
		local e = closing and nfBezier( t, 0, 0, 0.58, 1 ) or nfBezier( t, 0.25, 0.1, 0.25, 1 )
		local v = a[1] + ( a[2] - a[1] ) * e
		self._nfV = v
		self:SetAlpha( v * 255 )
		if ( self._nfX ) then self:SetPos( self._nfX, self._nfY + ( self._nfDy or -8 ) * ( 1 - v ) ) end
		if ( t >= 1 ) then
			self._nfAnim = nil
			if ( self._nfClosing ) then self:Remove() return end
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
		pnl:SetTitleAndID( err.title, err.addonid, groupID )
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
		pnl:SetGroup( groupID )
		self.ProblemPanels[ groupID ] = pnl
		self:InvalidateLayout()
	end
	pnl:ReceivedProblem( uid, prob )
end

function VUO_CloseProblems()
	if ( IsValid( nfActivePanel ) ) then nfActivePanel:FadeRemove() end
end

vgui.Register( "ProblemsPanel", PANEL, "EditablePanel" )
