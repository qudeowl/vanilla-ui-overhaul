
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

local default = derma.GetDefaultSkin()
if ( !default or !default.Colours ) then return end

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

local function Chevron( w, h, size, up, col )

	local x = math.floor( w * 0.5 ) - size
	local y = math.floor( ( h - size ) * 0.5 )

	surface.SetDrawColor( col.r, col.g, col.b, col.a )
	for i = 0, size * 2 do
		local d = math.abs( i - size )
		surface.DrawRect( x + i, y + ( up and d or size - d ), 1, 1 )
	end

end

local matCheck = Material( "vuo_ui/check.png", "smooth mips" )

local SKIN = {}

SKIN.PrintName		= "Vanilla UI+"
SKIN.Author			= "Qude"
SKIN.DermaVersion	= 1

local colText		= Color( 235, 240, 250, 255 )
local colTextDim	= Color( 158, 163, 170, 255 )
local colClose		= Color( 205, 209, 216, 255 )
local colTextOff	= Color( 210, 225, 248, 90 )
local colTitle		= Color( 238, 241, 246, 245 )
local colFrame		= Color( 0, 0, 0, 175 )
local colBorder		= Color( 255, 255, 255, 2 )
local colField		= Color( 26, 26, 26, 255 )
local colTooltip	= Color( 21, 21, 21, 250 )
local colButton		= Color( 255, 255, 255, 6 )
local colButtonOff	= Color( 255, 255, 255, 2 )
local colOnImage	= Color( 0, 0, 0, 175 )
local colBox		= Color( 110, 110, 110, 255 )
local colBoxInside	= Color( 10, 10, 10, 255 )
local colTrack		= Color( 255, 255, 255, 6 )
local colFill		= Color( 90, 90, 90, 255 )
local colScroll		= Color( 0, 0, 0, 76 )
local colGrip		= Color( 255, 255, 255, 12 )

local colHover, colDown, colRow, colAccent, colCheck

local buttonColors = {
	DImage = { colOnImage, colButtonOff }
}

local defaultButton = { colButton, colButtonOff }

local function GetButtonColors( panel )

	if ( !panel.VUOButtonColors ) then
		local parent = panel:GetParent()
		while ( IsValid( parent ) and !buttonColors[ parent.ClassName ] ) do parent = parent:GetParent() end

		panel.VUOButtonColors = IsValid( parent ) and buttonColors[ parent.ClassName ] or defaultButton
	end

	return panel.VUOButtonColors

end

SKIN.colTextEntryText				= colText
SKIN.colTextEntryTextCursor			= colText
SKIN.colTextEntryTextPlaceholder	= colTextDim

SKIN.Colours = table.Copy( default.Colours )

SKIN.Colours.Window.TitleActive		= colTitle
SKIN.Colours.Window.TitleInactive	= colTitle

SKIN.Colours.Button.Normal			= colText
SKIN.Colours.Button.Hover			= colText
SKIN.Colours.Button.Down			= colText
SKIN.Colours.Button.Disabled		= colTextOff

SKIN.Colours.Label.Default			= colText
SKIN.Colours.Label.Bright			= colText
SKIN.Colours.Label.Dark				= colText
SKIN.Colours.Label.Highlight		= colText

SKIN.Colours.TooltipText			= colTitle

local function UpdateAccents()

	local cfg = GetSettings()
	local pr, pg, pb = ParseColor( cfg.accentBlue, 17, 148, 240 )
	local sr, sg, sb = ParseColor( cfg.accentGreen, 60, 200, 140 )

	colHover	= Color( pr, pg, pb, 205 )
	colDown		= Color( sr, sg, sb, 225 )
	colRow		= Color( pr, pg, pb, 110 )
	colAccent	= Color( pr, pg, pb, 255 )
	colCheck	= Color( sr, sg, sb, 255 )

	SKIN.colTextEntryTextHighlight = colHover

end

UpdateAccents()

SKIN.UpdateAccents = UpdateAccents

function SKIN:PaintFrame( panel, w, h )

	draw.RoundedBox( cornerRadius, 0, 0, w, h, colFrame )
	RoundedOutline( 0, 0, w, h, colBorder )

end

function SKIN:PaintPanel( panel, w, h )

	if ( !panel.m_bBackground ) then return end

	draw.RoundedBox( cornerRadius, 0, 0, w, h, panel.m_bgColor or colField )

end

function SKIN:PaintButton( panel, w, h )

	if ( !panel.m_bBackground ) then return end

	local colors = GetButtonColors( panel )
	local col = colors[1]

	if ( !panel:IsEnabled() ) then
		col = colors[2]
	elseif ( panel.Depressed or panel:IsSelected() or panel:GetToggle() ) then
		col = colDown
	elseif ( panel.Hovered ) then
		col = colHover
	end

	draw.RoundedBox( cornerRadius, 0, 0, w, h, col )

end

function SKIN:PaintWindowCloseButton( panel, w, h )

	local col = colClose
	if ( panel.Depressed ) then
		col = colCheck
	elseif ( panel.Hovered ) then
		col = colAccent
	end

	local x, y = math.floor( w * 0.5 - 4 ), math.floor( h * 0.5 - 4 )

	surface.SetDrawColor( col.r, col.g, col.b, col.a )
	for i = 0, 8 do
		surface.DrawRect( x + i, y + i, 1, 1 )
		if ( i != 4 ) then surface.DrawRect( x + 8 - i, y + i, 1, 1 ) end
	end

end

function SKIN:PaintWindowMaximizeButton( panel, w, h )

	if ( !panel:IsEnabled() ) then return end

	default.PaintWindowMaximizeButton( default, panel, w, h )

end

function SKIN:PaintWindowMinimizeButton( panel, w, h )

	if ( !panel:IsEnabled() ) then return end

	default.PaintWindowMinimizeButton( default, panel, w, h )

end

function SKIN:PaintTextEntry( panel, w, h )

	local background = panel.m_bBackground

	if ( background ) then draw.RoundedBox( cornerRadius, 0, 0, w, h, colField ) end

	panel.m_bBackground = false
	default.PaintTextEntry( self, panel, w, h )
	panel.m_bBackground = background

end

function SKIN:PaintComboBox( panel, w, h )

	draw.RoundedBox( cornerRadius, 0, 0, w, h, colField )

end

function SKIN:PaintComboDownArrow( panel, w, h )

	local open = panel.ComboBox:IsMenuOpen()

	Chevron( w, h, 3, open, ( open or panel.ComboBox.Hovered ) and colText or colTextDim )

end

function SKIN:PaintNumberUp( panel, w, h )

	Chevron( w, h, 2, true, panel.Hovered and colText or colTextDim )

end

function SKIN:PaintNumberDown( panel, w, h )

	Chevron( w, h, 2, false, panel.Hovered and colText or colTextDim )

end

function SKIN:PaintMenu( panel, w, h )

	surface.SetDrawColor( 26, 26, 26, 255 )
	surface.DrawRect( 0, 0, w, h )

end

function SKIN:PaintMenuSpacer( panel, w, h )

	surface.SetDrawColor( 58, 58, 58, 255 )
	surface.DrawRect( 0, 0, w, h )

end

function SKIN:PaintMenuOption( panel, w, h )

	if ( panel:IsEnabled() and ( panel.Hovered or panel.Highlight ) ) then
		surface.SetDrawColor( colRow.r, colRow.g, colRow.b, colRow.a )
		surface.DrawRect( 0, 0, w, h )
	end

	if ( panel:GetChecked() ) then
		surface.SetDrawColor( 255, 255, 255, 255 )
		surface.SetMaterial( matCheck )
		surface.DrawTexturedRect( 6, math.floor( h * 0.5 ) - 6, 13, 13 )
	end

end

function SKIN:PaintCheckBox( panel, w, h )

	if ( panel:GetChecked() ) then
		draw.RoundedBox( 3, 1, 1, w - 2, h - 2, colCheck )
		surface.SetDrawColor( 38, 38, 38, 255 )
		surface.SetMaterial( matCheck )
		surface.DrawTexturedRect( 2, 2, w - 4, h - 4 )
	else
		draw.RoundedBox( 3, 1, 1, w - 2, h - 2, colBox )
		draw.RoundedBox( 2, 2, 2, w - 4, h - 4, colBoxInside )
	end

end

function SKIN:PaintRadioButton( panel, w, h )

	local r = math.floor( w * 0.5 )

	draw.RoundedBox( r, 0, 0, w, h, colBox )
	draw.RoundedBox( r - 1, 1, 1, w - 2, h - 2, colBoxInside )

	if ( panel:GetChecked() ) then draw.RoundedBox( r - 4, 4, 4, w - 8, h - 8, colCheck ) end

end

function SKIN:PaintNumSlider( panel, w, h )

	local y = math.floor( h * 0.5 ) - 3
	local fill = math.floor( ( w - 16 ) * math.Clamp( panel:GetSlideX(), 0, 1 ) )

	draw.RoundedBox( 3, 8, y, w - 16, 6, colTrack )

	if ( fill < 6 ) then return end

	local col = colFill
	if ( panel:IsEditing() ) then
		col = colDown
	elseif ( panel.Hovered or panel.Knob.Hovered ) then
		col = colHover
	end

	draw.RoundedBox( 3, 8, y, fill, 6, col )

end

function SKIN:PaintSliderKnob( panel, w, h )

	local slider = panel:GetParent()
	if ( slider.ClassName != "DSlider" ) then return default.PaintSliderKnob( default, panel, w, h ) end

	local editing = slider:IsEditing()
	if ( !editing and !slider.Hovered and !panel.Hovered ) then return end

	local r = math.floor( w * 0.5 )

	draw.RoundedBox( r, 0, 0, w, h, editing and colCheck or colAccent )
	draw.RoundedBox( r - 2, 2, 2, w - 4, h - 4, color_white )

end

function SKIN:PaintVScrollBar( panel, w, h )

	draw.RoundedBox( 2, w - 7, 0, 7, h, colScroll )

end

function SKIN:PaintScrollBarGrip( panel, w, h )

	local col = colGrip
	if ( panel.Depressed ) then
		col = colDown
	elseif ( panel.Hovered ) then
		col = colHover
	end

	draw.RoundedBox( 2, w - 7, 0, 7, h, col )

end

function SKIN:PaintListView( panel, w, h )

	if ( !panel.m_bBackground ) then return end

	draw.RoundedBox( cornerRadius, 0, 0, w, h, colField )

end

function SKIN:PaintListViewLine( panel, w, h )

	local col
	if ( panel:IsSelected() ) then
		col = colDown
	elseif ( panel.Hovered ) then
		col = colRow
	end

	if ( !col ) then return end

	surface.SetDrawColor( col.r, col.g, col.b, col.a )
	surface.DrawRect( 0, 0, w, h )

end

function SKIN:PaintTooltip( panel, w, h )

	draw.RoundedBox( cornerRadius, 0, 0, w, h, colTooltip )
	RoundedOutline( 0, 0, w, h, colBorder )

end

derma.DefineSkin( "VUO", "Vanilla UI+ menu windows", SKIN )

local wangColors = {
	txtR = Color( 240, 120, 120, 255 ),
	txtG = Color( 120, 205, 135, 255 ),
	txtB = Color( 125, 165, 255, 255 ),
	txtA = Color( 175, 178, 184, 255 )
}

local function IsCheckbox( panel )

	return IsValid( panel ) and panel.ClassName == "DCheckBoxLabel"

end

local function SpaceCheckboxes( group )

	local rows = {}
	for _, row in ipairs( group:GetChildren() ) do
		if ( row:IsVisible() ) then table.insert( rows, row ) end
	end

	for i, row in ipairs( rows ) do
		if ( IsCheckbox( row ) ) then
			local top = IsCheckbox( rows[ i - 1 ] ) and 0 or 6
			local bottom = IsCheckbox( rows[ i + 1 ] ) and 0 or 6

			if ( row.VUOTop != top or row.VUOBottom != bottom ) then
				row.VUOTop, row.VUOBottom = top, bottom
				row:DockMargin( 0, top, 0, bottom )
			end
		end
	end

end

local function ArrangeCrosshair( frame, group, mixer )

	for name, col in pairs( wangColors ) do
		if ( IsValid( mixer[ name ] ) ) then mixer[ name ]:SetTextColor( col ) end
	end

	mixer:SetTall( mixer:GetTall() - 12 )

	group.PerformLayout = SpaceCheckboxes
	SpaceCheckboxes( group )

	for _, image in ipairs( frame:GetChildren() ) do
		if ( image.ClassName == "DImage" ) then
			for _, row in ipairs( image:GetChildren() ) do
				local btn = row:GetChildren()[1]
				if ( IsValid( btn ) and btn.ClassName == "DButton" ) then btn:DockMargin( 0, 0, 4, 0 ) end
			end
		end
	end

end

local function ArrangeWindow( frame )

	if ( IsValid( frame.AddonListLabel ) ) then frame.AddonListLabel:SetTextColor( colText ) end

	for _, group in ipairs( frame:GetChildren() ) do
		if ( IsValid( group.VBar ) ) then
			group.VBar:SetHideButtons( true )
			group.VBar:InvalidateLayout()
		end

		for _, panel in ipairs( group:GetChildren() ) do
			if ( panel.ClassName == "DColorMixer" ) then ArrangeCrosshair( frame, group, panel ) end
		end
	end

end

local frameControl = vgui.GetControlTable( "DFrame" )
local frameInit = frameControl.Init

frameControl.Init = function( self )

	UpdateAccents()

	self:SetSkin( "VUO" )
	frameInit( self )

	timer.Simple( 0, function()
		if ( IsValid( self ) ) then ArrangeWindow( self ) end
	end )

end

local menuControl = vgui.GetControlTable( "DMenu" )
local menuInit = menuControl.Init

menuControl.Init = function( self )

	self:SetSkin( "VUO" )
	menuInit( self )

end
