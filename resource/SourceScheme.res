Scheme
{

	Colors
	{
		"White"					"255 255 255 255"
		"TextPrimary"			"224 224 224 255"
		"DarkGrey"				"42 42 42 255"
		"DarkerGrey"			"26 26 26 255"
		"BorderGrey"			"58 58 58 255"
		"ScrollGrey"			"74 74 74 255"
		"DarkGreen"				"45 80 22 255"
		"DarkGreenAccent"		"58 107 31 255"
		"GreenHighlight"		"74 128 40 255"
		"ErrorOrange"			"196 58 0 255"
		"TransparentBlack"		"0 0 0 128"
		"Black"					"0 0 0 255"
		"Blank"					"0 0 0 0"
		"BGOpaque"				"26 26 26 250"
		"BGTransparent"			"26 26 26 0"
		"WhiteTransparent"		"255 255 255 0"

		"Theme_WindowBG"        "12 12 12 215"

		"Theme_ContentBG"       "16 16 16 165"

		"Theme_TextBG"          "8 8 8 200"

		"Theme_Text"            "224 236 255 255"

		"Theme_Button"          "255 255 255 6"

		"Theme_ButtonHover"     "17 148 240 205"

		"Theme_Border"          "255 255 255 25"

		"Theme_Blue"            "17 148 240 255"

		"Theme_Blue_Light"      "17 148 240 110"

		"Theme_Green"           "60 200 140 255"
		"Theme_Green_Dim"       "60 200 140 180"

		"Theme_TitleBG"         "16 16 16 220"
	}

	BaseSettings
	{

		Border.Bright					"Theme_Blue"
		Border.Dark						"26 26 26 198"
		Border.Selection				"0 0 0 0"
		Border.DarkSolid				"0 0 0 0"
		Border.Subtle					"58 58 58 255"

		Button.TextColor				"Theme_Text"
		Button.BgColor					"Theme_Button"
		Button.ArmedTextColor			"White"
		Button.ArmedBgColor				"Theme_ButtonHover"
		Button.DepressedTextColor		"White"
		Button.DepressedBgColor			"Theme_Green_Dim"
		Button.FocusBorderColor			"Blank"
		Button.FocusBorderColor			"Blank"

		CheckButton.TextColor			"Theme_Text"
		CheckButton.SelectedTextColor	"Theme_Text"
		CheckButton.BgColor				"Theme_ContentBG"
		CheckButton.Border1				"110 110 110 255"
		CheckButton.Border2				"110 110 110 255"
		CheckButton.Check				"Theme_Green"
		CheckButton.DisabledFgColor		"140 150 165 255"
		CheckButton.HighlightFgColor	"White"
		CheckButton.ArmedBgColor		"Blank"
		CheckButton.DepressedBgColor	"Blank"
		CheckButton.DisabledBgColor		"Theme_ContentBG"

		ComboBoxButton.ArrowColor		"170 174 180 255"
		ComboBoxButton.ArmedArrowColor	"232 238 247 255"
		ComboBoxButton.BgColor			"Blank"
		ComboBoxButton.DisabledBgColor	"Blank"

		Frame.TitleTextInsetX			16
		Frame.ClientInsetX				8
		Frame.ClientInsetY				6
		Frame.BgColor					"0 0 0 175"
		Frame.OutOfFocusBgColor			"0 0 0 175"
		Frame.FocusTransitionEffectTime	"0.3"
		Frame.TransitionEffectTime		"0.3"
		Frame.AutoSnapRange				"0"
		FrameGrip.Color1				"Theme_Blue_Light"
		FrameGrip.Color2				"20 20 20 196"
		FrameTitleButton.FgColor		"224 236 255 200"
		FrameTitleButton.BgColor		"0 0 0 0"
		FrameTitleButton.DisabledFgColor	"140 140 140 192"
		FrameTitleButton.DisabledBgColor	"0 0 0 0"
		FrameSystemButton.FgColor		"Blank"
		FrameSystemButton.BgColor		"Blank"
		FrameSystemButton.Icon			""
		FrameSystemButton.DisabledIcon	""
		FrameTitleBar.Font				"Default"		[$WIN32]
		FrameTitleBar.Font				"DefaultLarge"	[$WIN32]
		FrameTitleBar.TextColor			"Theme_Blue"
		FrameTitleBar.BgColor			"Blank"
		FrameTitleBar.DisabledTextColor	"140 140 140 255"
		FrameTitleBar.DisabledBgColor	"0 0 0 0"

		GraphPanel.FgColor				"White"
		GraphPanel.BgColor				"0 0 0 128"

		Label.TextDullColor				"158 163 170 255"
		Label.TextColor					"Theme_Text"
		Label.TextBrightColor			"255 255 255 255"
		Label.SelectedTextColor			"White"
		Label.BgColor					"0 0 0 0"
		Label.DisabledFgColor1			"Blank"
		Label.DisabledFgColor2			"140 150 165 255"

		ListPanel.TextColor					"Theme_Text"
		ListPanel.TextBgColor				"Blank"
		ListPanel.BgColor					"Theme_ContentBG"
		ListPanel.SelectedTextColor			"White"
		ListPanel.SelectedBgColor			"Theme_Green_Dim"
		ListPanel.OutOfFocusSelectedTextColor	"Theme_Text"
		ListPanel.SelectedOutOfFocusBgColor	"Theme_Blue"
		ListPanel.EmptyListInfoTextColor	"Theme_Text"

		Menu.TextColor					"Theme_Text"
		Menu.BgColor					"26 26 26 255"
		Menu.ArmedTextColor				"White"
		Menu.ArmedBgColor				"Theme_Blue_Light"
		Menu.TextInset					"6"

		Panel.FgColor					"Theme_Text"
		Panel.BgColor					"0 0 0 0"

		ProgressBar.FgColor				"Theme_Blue"
		ProgressBar.BgColor				"0 0 0 128"

		PropertySheet.TextColor				"180 192 210 255"
		PropertySheet.SelectedTextColor		"Theme_Green"
		PropertySheet.SelectedBgColor		"Theme_Green_Dim"
		PropertySheet.TransitionEffectTime	"0.25"
		PropertySheet.BgColor				"Theme_ContentBG"

		RadioButton.TextColor			"Theme_Text"
		RadioButton.SelectedTextColor	"White"

		RichText.TextColor				"Theme_Text"
		RichText.BgColor				"0 0 0 125"
		RichText.SelectedTextColor		"White"
		RichText.SelectedBgColor		"Theme_Green_Dim"

		ScrollBar.Wide					10

		ScrollBarButton.FgColor				"0 0 0 0"
		ScrollBarButton.BgColor				"0 0 0 60"
		ScrollBarButton.ArmedFgColor		"0 0 0 0"
		ScrollBarButton.ArmedBgColor		"0 0 0 60"
		ScrollBarButton.DepressedFgColor	"0 0 0 0"
		ScrollBarButton.DepressedBgColor	"0 0 0 60"

		ScrollBarSlider.FgColor				"17 148 240 190"
		ScrollBarSlider.BgColor				"0 0 0 60"

		SectionedListPanel.HeaderTextColor	"Theme_Blue"
		SectionedListPanel.HeaderBgColor	"Blank"
		SectionedListPanel.DividerColor		"58 58 58 150"
		SectionedListPanel.TextColor		"Theme_Text"
		SectionedListPanel.BrightTextColor	"255 255 255 255"
		SectionedListPanel.BgColor			"Theme_WindowBG"
		SectionedListPanel.SelectedTextColor			"White"
		SectionedListPanel.SelectedBgColor			"Theme_Blue"
		SectionedListPanel.OutOfFocusSelectedTextColor	"Theme_Text"
		SectionedListPanel.OutOfFocusSelectedBgColor	"Theme_Blue"

		Slider.NobColor				"Theme_Blue"
		Slider.TextColor			"Theme_Text"
		Slider.TrackColor			"32 32 32 200"
		Slider.DisabledTextColor1	"Blank"
		Slider.DisabledTextColor2	"140 150 165 255"

		TextEntry.TextColor			"Theme_Text"
		TextEntry.BgColor			"26 26 26 255"
		TextEntry.CursorColor		"Theme_Blue"
		TextEntry.DisabledTextColor	"58 58 58 255"
		TextEntry.DisabledBgColor	"Theme_ContentBG"
		TextEntry.SelectedTextColor	"255 255 255 255"
		TextEntry.SelectedBgColor	"Theme_Green_Dim"
		TextEntry.OutOfFocusSelectedBgColor	"Theme_Green_Dim"
		TextEntry.FocusEdgeColor	"Theme_Blue_Light"

		ToggleButton.SelectedTextColor	"Theme_Blue_Light"

		Tooltip.TextColor			"Theme_Text"
		Tooltip.BgColor				"24 24 24 255"

		TreeView.BgColor			"26 26 26 0"

		WizardSubPanel.BgColor		"Blank"

		MainMenu.TextColor			"Theme_Text"
		MainMenu.ArmedTextColor		"Theme_Blue"
		MainMenu.DepressedTextColor	"Theme_Blue"
		MainMenu.MenuItemHeight		"30"
		MainMenu.Inset				"32"
		MainMenu.Backdrop			"0 0 0 156"

		Console.TextColor			"Theme_Text"
		Console.DevTextColor		"Theme_Blue"

		NewGame.TextColor			"Theme_Text"
		NewGame.FillColor			"Theme_WindowBG"
		NewGame.SelectionColor		"Theme_Blue"
		NewGame.DisabledColor		"58 58 58 196"

		MessageDialog.MatchmakingBG				"Theme_WindowBG"
		MessageDialog.MatchmakingBGBlack		"20 20 20 255"

		MatchmakingMenuItemTitleColor		"Theme_Text"
		MatchmakingMenuItemDescriptionColor	"Theme_Text"

		"QuickListBGDeselected"		"Theme_WindowBG"
		"QuickListBGSelected"		"Theme_Blue"
	}

	BitmapFontFiles
	{

		"Buttons"		"materials/vgui/fonts/buttons_32.vbf"
	}

	Fonts
	{

		"DebugFixed"
		{
			"1"
			{
				"name"		"Courier New"
				"tall"		"10"
				"weight"	"500"
				"antialias" "1"
			}
		}

		"DebugFixedSmall"
		{
			"1"
			{
				"name"		"Courier New"
				"tall"		"7"
				"weight"	"500"
				"antialias" "1"
			}
		}
		"DefaultFixedOutline"
		{
			"1"
			{
				"name"		"Lucida Console" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"14" [$LINUX]
				"tall"		 "10"
				"tall_lodef" "15"
				"tall_hidef" "20"
				"weight"	 "0"
				"outline"	 "1"
			}
		}
		"Default"
		{
			"1"
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"16"
				"weight"	"500"
			}
		}
		"DefaultBold"
		{
			"1"
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"16"
				"weight"	"1000"
			}
		}
		"DefaultUnderline"
		{
			"1"
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"16"
				"weight"	"500"
				"underline" "1"
			}
		}
		"DefaultSmall"
		{
			"1"
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"16" [$WINDOWS]
				"tall"		"14" [$OSX]
				"tall"		"16" [$LINUX]
				"weight"	"0"
				"antialias"	"1" [$WINDOWS]
			}
		}
		"DefaultSmallDropShadow"
		{
			"1"
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"13"
				"weight"	"0"
				"dropshadow" "1"
			}
		}
		"DefaultVerySmall"
		{
			"1"
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"12"
				"weight"	"0"
			}
		}

		"DefaultLarge"
		{
			"1"
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"18"
				"weight"	"0"
			}
		}
		"UiBold"
		{
			"1"	[$WIN32]
			{
				"name"		"Tahoma" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"12"
				"weight"	"1000"
			}
			"1"	[$X360]
			{
				"name"		"Tahoma"
				"tall"		"24"
				"weight"	"2000"
				"outline"	"1"
			}
		}
		"ChapterTitle"	[$X360]
		{
			"1"
			{
				"name"			"Tahoma"
				"tall"			"20"
				"tall_hidef"	"28"
				"weight"		"2000"
				"outline"		"1"
			}
		}
		"ChapterTitleBlur"	[$X360]
		{
			"1"
			{
				"name"			"Tahoma"
				"tall"			"20"
				"tall_hidef"	"28"
				"weight"		"2000"
				"blur"			"3"
				"blur_hidef"	"5"
			}
		}
		"MenuLarge"
		{
			"1"	[$LINUX]
			{
				"name"		"Helvetica Bold"
				"tall"		"20"
				"antialias" "1"
			}
			"1"	[!$LINUX]
			{
				"name"		"Verdana"
				"tall"		"16"
				"weight"	"600"
				"antialias" "1"
			}
			"1"	[$X360]
			{
				"name"		"Verdana"
				"tall"			"14"
				"tall_hidef"	"20"
				"weight"	"1200"
				"antialias" "1"
				"outline" "1"
			}
		}
		"AchievementTitleFont"
		{
			"1"
			{
				"name"		"Verdana"
				"tall"		"20"
				"weight"	"1200"
				"antialias" "1"
				"outline" "1"
			}
		}

		"AchievementTitleFontSmaller"
		{
			"1"
			{
				"name"		"Verdana"
				"tall"		"18"
				"weight"	"1200"
				"antialias" "1"

			}
		}

		"AchievementDescriptionFont"
		{
			"1"
			{
				"name"		"Verdana"
				"tall"		"15"
				"weight"	"1200"
				"antialias" "1"
				"outline" "1"
				"yres"		"0 480"
			}
			"2"
			{
				"name"		"Verdana"
				"tall"		"20"
				"weight"	"1200"
				"antialias" "1"
				"outline" "1"
				"yres"	 "481 10000"
			}
		}

		GameUIButtons
		{
			"1"	[$X360]
			{
				"bitmap"	"1"
				"name"		"Buttons"
				"scalex"	"0.63"
				"scaley"	"0.63"
				"scalex_hidef"	"1.0"
				"scaley_hidef"	"1.0"
				"scalex_lodef"	"0.75"
				"scaley_lodef"	"0.75"
			}
		}
		"ConsoleText"
		{
			"1"
			{
				"name"		"Lucida Console" [$WINDOWS]
				"name"		"Verdana" [!$WINDOWS]
				"tall"		"15" [$WINDOWS]
				"tall"		"15" [!$WINDOWS]
				"weight"	"500"
			}
		}

		"Marlett"
		{
			"1"
			{
				"name"		"VUO Symbols" [$WINDOWS]
				"name"		"Marlett" [!$WINDOWS]
				"tall"		"14"
				"weight"	"0"
				"antialias"	"1" [$WINDOWS]
				"symbol"	"1" [!$WINDOWS]
			}
		}

		"Trebuchet24"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"24"
				"weight"	"900"
			}
		}

		"Trebuchet20"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"20"
				"weight"	"900"
			}
		}

		"Trebuchet18"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"18"
				"weight"	"900"
			}
		}

		"HUDNumber"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"40"
				"weight"	"900"
			}
		}
		"HUDNumber1"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"41"
				"weight"	"900"
			}
		}
		"HUDNumber2"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"42"
				"weight"	"900"
			}
		}
		"HUDNumber3"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"43"
				"weight"	"900"
			}
		}
		"HUDNumber4"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"44"
				"weight"	"900"
			}
		}
		"HUDNumber5"
		{
			"1"
			{
				"name"		"Trebuchet MS"
				"tall"		"45"
				"weight"	"900"
			}
		}
		"DefaultFixed"
		{
			"1"
			{
				"name"		 "Lucida Console" [$WINDOWS]
				"name"		 "Lucida Console" [$X360]
				"name"		 "Verdana" [$LINUX]
				"tall"		"11" [$LINUX]
				"tall"		"10"
				"weight"	"0"
			}

		}

		"DefaultFixedDropShadow"
		{
			"1"
			{
				"name"		 "Lucida Console" [$WINDOWS]
				"name"		 "Lucida Console" [$X360]
				"name"		 "Lucida Console" [$OSX]
				"name"		 "Courier" [$LINUX]
				"tall"		"14" [$LINUX]
				"tall"		"10"
				"weight"	"0"
				"dropshadow" "1"
			}

		}

		"CloseCaption_Normal"
		{
			"1"
			{
				"name"		"Tahoma" [!$POSIX]
				"name"		"Verdana" [$POSIX]
				"tall"		"16"
				"weight"	"500"
			}
		}
		"CloseCaption_Italic"
		{
			"1"
			{
				"name"		"Tahoma"
				"tall"		"16"
				"weight"	"500"
				"italic"	"1"
			}
		}
		"CloseCaption_Bold"
		{
			"1"
			{
				"name"		"Tahoma" [!$POSIX]
				"name"		"Verdana Bold" [$POSIX]
				"tall"		"16"
				"weight"	"900"
			}
		}
		"CloseCaption_BoldItalic"
		{
			"1"
			{
				"name"		"Tahoma" [!$POSIX]
				"name"		"Verdana Bold Italic" [$POSIX]
				"tall"		"16"
				"weight"	"900"
				"italic"	"1"
			}
		}

		TitleFont
		{
			"1"
			{
				"name"		"HalfLife2"
				"tall"		"72"
				"weight"	"400"
				"antialias"	"1"
				"custom"	"1"
			}
		}

		TitleFont2
		{
			"1"
			{
				"name"		"HalfLife2"
				"tall"		"120"
				"weight"	"400"
				"antialias"	"1"
				"custom"	"1"
			}
		}

		AppchooserGameTitleFont	[$X360]
		{
			"1"
			{
				"name"			"Trebuchet MS"
				"tall"			"16"
				"tall_hidef"	"24"
				"weight"		"900"
				"antialias"		"1"
			}
		}

		AppchooserGameTitleFontBlur	[$X360]
		{
			"1"
			{
				"name"			"Trebuchet MS"
				"tall"			"16"
				"tall_hidef"	"24"
				"weight"		"900"
				"blur"			"3"
				"blur_hidef"	"5"
				"antialias"		"1"
			}
		}

		StatsTitle	[$WIN32]
		{
			"1"
			{
				"name"		"Arial" [!$POSIX]
				"name"		"Verdana Bold" [$POSIX]
				"weight"		"2000"
				"tall"			"20"
				"antialias"		"1"
			}
		}

		StatsText	[$WIN32]
		{
			"1"
			{
				"name"		"Arial" [!$POSIX]
				"name"		"Verdana Bold" [$POSIX]
				"weight"		"2000"
				"tall"			"18"
				"antialias"		"1"
			}
		}

		AchievementItemTitle	[$WIN32]
		{
			"1"
			{
				"name"		"Arial" [!$POSIX]
				"name"		"Verdana Bold" [$POSIX]
				"weight"		"1500"
				"tall"			"16" [!$POSIX]
				"tall"			"18" [$POSIX]
				"antialias"		"1"
			}
		}

		AchievementItemDate	[$WIN32]
		{
			"1"
			{
				"name"		"Arial" [!$POSIX]
				"name"		"Verdana Bold" [$POSIX]
				"weight"		"1500"
				"tall"			"16"
				"antialias"		"1"
			}
		}

		StatsPageText
		{
			"1"
			{
				"name"		"Arial" [!$POSIX]
				"name"		"Verdana Bold" [$POSIX]
				"weight"		"1500"
				"tall"			"14" [!$POSIX]
				"tall"			"16" [$POSIX]
				"antialias"		"1"
			}
		}

		AchievementItemTitleLarge	[$WIN32]
		{
			"1"
			{
				"name"		"Arial" [!$POSIX]
				"name"		"Verdana Bold" [$POSIX]
				"weight"		"1500"
				"tall"			"18" [!$POSIX]
				"tall"			"19" [$POSIX]
				"antialias"		"1"
			}
		}

		AchievementItemDescription	[$WIN32]
		{
			"1"
			{
				"name"		"Arial" [!$POSIX]
				"name"		"Verdana" [$POSIX]
				"weight"		"1000"
				"tall"			"14" [!$POSIX]
				"tall"			"15" [$POSIX]
				"antialias"		"1"
			}
		}

		"ServerBrowserTitle"
		{
			"1"
			{
				"name"		"Tahoma" [!$POSIX]
				"name"		"Verdana" [$POSIX]
				"tall"		"35"
				"tall_lodef"	"40"
				"weight"	"500"
				"additive"	"0"
				"antialias" "1"
			}
		}

		"ServerBrowserSmall"
		{
			"1"
			{
				"name"		"Tahoma"
				"tall"		"16"
				"weight"	"0"
				"range"		"0x0000 0x017F"
				"yres"	"480 599"
			}
			"2"
			{
				"name"		"Tahoma"
				"tall"		"16"
				"weight"	"0"
				"range"		"0x0000 0x017F"
				"yres"	"600 767"
			}
			"3"
			{
				"name"		"Tahoma"
				"tall"		"16"
				"weight"	"0"
				"range"		"0x0000 0x017F"
				"yres"	"768 1023"
				"antialias"	"1"
			}
			"4"
			{
				"name"		"Tahoma"
				"tall"		"19"
				"weight"	"0"
				"range"		"0x0000 0x017F"
				"yres"	"1024 1199"
				"antialias"	"1"
			}
			"5"
			{
				"name"		"Tahoma"
				"tall"		"19"
				"weight"	"0"
				"range"		"0x0000 0x017F"
				"yres"	"1200 6000"
				"antialias"	"1"
			}
		}

	}

	Borders
	{
		BaseBorder		SubtleBorder
		ButtonBorder	DepressedBorder
		ComboBoxBorder	DepressedBorder
		MenuBorder		SubtleBorder
		BrowserBorder	DepressedBorder
		PropertySheetBorder	RaisedBorder

		FrameBorder
		{

			Left
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}
		}

		SubtleBorder
		{
			"inset" "0 0 0 0"
			Left
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}
		}

		DepressedBorder
		{
			"inset" "0 0 0 0"
			Left
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}
		}
		RaisedBorder
		{
			"inset" "0 0 0 0"
			Left
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}
		}

		TitleButtonBorder
		{
			"backgroundtype" "0"
		}

		TitleButtonDisabledBorder
		{
			"backgroundtype" "0"
		}

		TitleButtonDepressedBorder
		{
			"backgroundtype" "0"
		}

		ScrollBarButtonBorder
		{
			"inset" "0 0 0 0"
			Left
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}
		}

		ScrollBarButtonDepressedBorder
		{
			"inset" "0 0 0 0"
			Left
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}
		}

		TabBorder
		{
			"inset" "1 1 1 1"

			render
			{
				"0" "fill( x0, y0, x1, y1, Black )"
			}

			render_bg
			{
				"0" "fill( x0, y0, x1, y1, Orange )"
			}

		}

		TabActiveBorder
		{
			"inset" "1 1 1 1"
			Left
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

		}

		ToolTipBorder
		{
			"inset" "0 0 1 0"
			Left
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.Subtle"
					"offset" "0 0"
				}
			}
		}

		ButtonKeyFocusBorder
		{
			"inset" "0 0 0 0"
			Left
			{
				"1"
				{
					"color" "Border.Selection"
					"offset" "0 0"
				}
			}
			Top
			{
				"1"
				{
					"color" "Border.Selection"
					"offset" "0 0"
				}
			}
			Right
			{
				"1"
				{
					"color" "Border.Selection"
					"offset" "0 0"
				}
			}
			Bottom
			{
				"1"
				{
					"color" "Border.Selection"
					"offset" "0 0"
				}
			}
		}

		ButtonDepressedBorder
		{
			"inset" "0 0 0 0"
			Left
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 1"
				}
			}

			Right
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "1 0"
				}
			}

			Top
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}

			Bottom
			{
				"1"
				{
					"color" "Border.DarkSolid"
					"offset" "0 0"
				}
			}
		}
	}

	CustomFontFiles
	{
		"1"		"resource/HALFLIFE2.ttf"
		"2"		"resource/HL2EP2.ttf"
		"3"		"resource/marlett.ttf"
		"4"		"resource/fonts/vuo_symbols.ttf"
	}
}
