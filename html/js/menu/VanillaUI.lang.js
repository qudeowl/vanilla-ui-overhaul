var vuoLangNames = {
	'bg': 'Български', 'cs': 'Čeština', 'da': 'Dansk', 'de': 'Deutsch', 'el': 'Ελληνικά',
	'en': 'English', 'en-pt': 'Pirate', 'es-es': 'Español', 'et': 'Eesti', 'fi': 'Suomi',
	'fr': 'Français', 'he': 'עברית', 'hr': 'Hrvatski', 'hu': 'Magyar', 'it': 'Italiano',
	'ja': '日本語', 'ko': '한국어', 'lt': 'Lietuvių', 'nl': 'Nederlands', 'no': 'Norsk',
	'pl': 'Polski', 'pt-br': 'Português (BR)', 'pt-pt': 'Português (PT)', 'ru': 'Русский',
	'sk': 'Slovenčina', 'sv-se': 'Svenska', 'th': 'ไทย', 'tr': 'Türkçe', 'uk': 'Українська',
	'vi': 'Tiếng Việt', 'zh-cn': '简体中文', 'zh-tw': '繁體中文'
};

var vuoNavI18n = {
	music: {
		'bg': 'Музика', 'cs': 'Hudba', 'da': 'Musik', 'de': 'Musik', 'el': 'Μουσική',
		'en': 'Music', 'en-pt': 'Shanty', 'es-es': 'Música', 'et': 'Muusika', 'fi': 'Musiikki',
		'fr': 'Musique', 'he': 'מוסיקה', 'hr': 'Glazba', 'hu': 'Zene', 'it': 'Musica',
		'ja': '音楽', 'ko': '음악', 'lt': 'Muzika', 'nl': 'Muziek', 'no': 'Musikk',
		'pl': 'Muzyka', 'pt-br': 'Música', 'pt-pt': 'Música', 'ru': 'Музыка',
		'sk': 'Hudba', 'sv-se': 'Musik', 'th': 'ดนตรี', 'tr': 'Müzik', 'uk': 'Музика',
		'vi': 'Âm nhạc', 'zh-cn': '音乐', 'zh-tw': '音樂'
	},
	settings: {
		'bg': 'Настройки', 'cs': 'Nastavení', 'da': 'Indstillinger', 'de': 'Einstellungen', 'el': 'Ρυθμίσεις',
		'en': 'Settings', 'en-pt': "Settin's", 'es-es': 'Ajustes', 'et': 'Seaded', 'fi': 'Asetukset',
		'fr': 'Paramètres', 'he': 'הגדרות', 'hr': 'Postavke', 'hu': 'Beállítások', 'it': 'Impostazioni',
		'ja': '設定', 'ko': '설정', 'lt': 'Nustatymai', 'nl': 'Instellingen', 'no': 'Innstillinger',
		'pl': 'Ustawienia', 'pt-br': 'Configurações', 'pt-pt': 'Definições', 'ru': 'Настройки',
		'sk': 'Nastavenia', 'sv-se': 'Inställningar', 'th': 'การตั้งค่า', 'tr': 'Ayarlar', 'uk': 'Налаштування',
		'vi': 'Cài đặt', 'zh-cn': '设置', 'zh-tw': '設定'
	}
};

function vuoNavLang()
{
	var l = ( typeof gScope !== 'undefined' && gScope && gScope.Language ) ? gScope.Language : 'en';
	return String( l ).toLowerCase();
}

function vuoNavLabel( kind )
{
	var map = vuoNavI18n[kind] || {};
	var lang = vuoNavLang();
	return map[lang] || map[ lang.split( '-' )[0] ] || map['en'] || '';
}

var vuoLocI18n = {
	now_playing: {
		'en': 'Now Playing', 'bg': 'Сега свири', 'cs': 'Právě hraje', 'da': 'Afspiller nu', 'de': 'Läuft gerade', 'el': 'Παίζει τώρα',
		'en-pt': "Now Playin'", 'es-es': 'Reproduciendo', 'et': 'Hetkel mängib', 'fi': 'Nyt soi', 'fr': 'En lecture', 'he': 'מתנגן כעת',
		'hr': 'Sada svira', 'hu': 'Most szól', 'it': 'In riproduzione', 'ja': '再生中', 'ko': '재생 중', 'lt': 'Dabar grojama', 'nl': 'Nu speelt',
		'no': 'Spilles nå', 'pl': 'Teraz odtwarzane', 'pt-br': 'Tocando agora', 'pt-pt': 'A tocar', 'ru': 'Сейчас играет', 'sk': 'Práve hrá',
		'sv-se': 'Spelas nu', 'th': 'กำลังเล่น', 'tr': 'Şimdi Çalıyor', 'uk': 'Зараз грає', 'vi': 'Đang phát', 'zh-cn': '正在播放', 'zh-tw': '正在播放'
	},
	play_on_open: {
		'en': 'Play when the menu opens', 'bg': 'Пускай при отваряне на менюто', 'cs': 'Přehrát po otevření menu', 'da': 'Afspil når menuen åbnes',
		'de': 'Beim Öffnen des Menüs abspielen', 'el': 'Αναπαραγωγή με το άνοιγμα του μενού', 'es-es': 'Reproducir al abrir el menú',
		'et': 'Mängi menüü avamisel', 'fi': 'Toista, kun valikko avautuu', 'fr': 'Lire à l\'ouverture du menu', 'he': 'נגן כשהתפריט נפתח',
		'hr': 'Reproduciraj pri otvaranju izbornika', 'hu': 'Lejátszás a menü megnyitásakor', 'it': 'Riproduci all\'apertura del menu',
		'ja': 'メニューを開いたら再生', 'ko': '메뉴를 열면 재생', 'lt': 'Groti atidarius meniu', 'nl': 'Afspelen bij openen menu', 'no': 'Spill av når menyen åpnes',
		'pl': 'Odtwarzaj po otwarciu menu', 'pt-br': 'Tocar ao abrir o menu', 'pt-pt': 'Reproduzir ao abrir o menu', 'ru': 'Играть при открытии меню',
		'sk': 'Prehrať po otvorení menu', 'sv-se': 'Spela upp när menyn öppnas', 'th': 'เล่นเมื่อเปิดเมนู', 'tr': 'Menü açılınca çal',
		'uk': 'Грати під час відкриття меню', 'vi': 'Phát khi mở menu', 'zh-cn': '打开菜单时播放', 'zh-tw': '開啟選單時播放'
	},
	shuffle: {
		'en': 'Shuffle', 'bg': 'Разбъркай', 'cs': 'Náhodně', 'da': 'Bland', 'de': 'Zufall', 'el': 'Τυχαία', 'es-es': 'Aleatorio', 'et': 'Juhuslik',
		'fi': 'Sekoita', 'fr': 'Aléatoire', 'he': 'ערבוב', 'hr': 'Nasumično', 'hu': 'Keverés', 'it': 'Casuale', 'ja': 'シャッフル', 'ko': '셔플',
		'lt': 'Maišyti', 'nl': 'Willekeurig', 'no': 'Tilfeldig', 'pl': 'Losowo', 'pt-br': 'Aleatório', 'pt-pt': 'Aleatório', 'ru': 'Перемешать',
		'sk': 'Náhodne', 'sv-se': 'Blanda', 'th': 'สุ่ม', 'tr': 'Karışık', 'uk': 'Перемішати', 'vi': 'Ngẫu nhiên', 'zh-cn': '随机', 'zh-tw': '隨機'
	},
	repeat: {
		'en': 'Repeat', 'bg': 'Повтори', 'cs': 'Opakovat', 'da': 'Gentag', 'de': 'Wiederholen', 'el': 'Επανάληψη', 'es-es': 'Repetir', 'et': 'Korda',
		'fi': 'Kertaus', 'fr': 'Répéter', 'he': 'חזרה', 'hr': 'Ponovi', 'hu': 'Ismétlés', 'it': 'Ripeti', 'ja': 'リピート', 'ko': '반복', 'lt': 'Kartoti',
		'nl': 'Herhalen', 'no': 'Gjenta', 'pl': 'Powtarzaj', 'pt-br': 'Repetir', 'pt-pt': 'Repetir', 'ru': 'Повтор', 'sk': 'Opakovať',
		'sv-se': 'Upprepa', 'th': 'เล่นซ้ำ', 'tr': 'Tekrar', 'uk': 'Повтор', 'vi': 'Lặp lại', 'zh-cn': '循环', 'zh-tw': '循環'
	},
	rep_off: {
		'en': 'Off', 'bg': 'Изкл', 'cs': 'Vyp', 'da': 'Fra', 'de': 'Aus', 'el': 'Όχι', 'es-es': 'No', 'et': 'Väljas', 'fi': 'Pois', 'fr': 'Non',
		'he': 'כבוי', 'hr': 'Isklj', 'hu': 'Ki', 'it': 'No', 'ja': 'オフ', 'ko': '끔', 'lt': 'Išj', 'nl': 'Uit', 'no': 'Av', 'pl': 'Wył', 'pt-br': 'Não',
		'pt-pt': 'Não', 'ru': 'Выкл', 'sk': 'Vyp', 'sv-se': 'Av', 'th': 'ปิด', 'tr': 'Kapalı', 'uk': 'Вимк', 'vi': 'Tắt', 'zh-cn': '关', 'zh-tw': '關'
	},
	rep_all: {
		'en': 'All', 'bg': 'Всички', 'cs': 'Vše', 'da': 'Alle', 'de': 'Alle', 'el': 'Όλα', 'es-es': 'Todo', 'et': 'Kõik', 'fi': 'Kaikki',
		'fr': 'Tout', 'he': 'הכל', 'hr': 'Sve', 'hu': 'Mind', 'it': 'Tutti', 'ja': '全曲', 'ko': '전체', 'lt': 'Visi', 'nl': 'Alle', 'no': 'Alle',
		'pl': 'Wszystko', 'pt-br': 'Tudo', 'pt-pt': 'Tudo', 'ru': 'Все', 'sk': 'Všetko', 'sv-se': 'Alla', 'th': 'ทั้งหมด', 'tr': 'Tümü', 'uk': 'Усі',
		'vi': 'Tất cả', 'zh-cn': '全部', 'zh-tw': '全部'
	},
	rep_one: {
		'en': 'One', 'bg': 'Една', 'cs': 'Jedna', 'da': 'Én', 'de': 'Eins', 'el': 'Ένα', 'es-es': 'Una', 'et': 'Üks', 'fi': 'Yksi', 'fr': 'Une',
		'he': 'אחד', 'hr': 'Jedna', 'hu': 'Egy', 'it': 'Una', 'ja': '1曲', 'ko': '한 곡', 'lt': 'Viena', 'nl': 'Eén', 'no': 'Én', 'pl': 'Jedna',
		'pt-br': 'Uma', 'pt-pt': 'Uma', 'ru': 'Одна', 'sk': 'Jedna', 'sv-se': 'En', 'th': 'เพลงเดียว', 'tr': 'Tek', 'uk': 'Одна', 'vi': 'Một',
		'zh-cn': '单曲', 'zh-tw': '單曲'
	},
	crossfade: {
		'en': 'Crossfade', 'bg': 'Кросфейд', 'cs': 'Prolínání', 'da': 'Overtoning', 'de': 'Überblendung', 'el': 'Μετάβαση',
		'es-es': 'Fundido cruzado', 'et': 'Üleminek', 'fi': 'Ristihäivytys', 'fr': 'Fondu enchaîné', 'he': 'קרוספייד', 'hr': 'Prijelaz',
		'hu': 'Áttűnés', 'it': 'Dissolvenza', 'ja': 'クロスフェード', 'ko': '크로스페이드', 'lt': 'Perėjimas', 'nl': 'Overvloeien', 'no': 'Overtoning',
		'pl': 'Płynne przejście', 'pt-br': 'Transição suave', 'pt-pt': 'Transição suave', 'ru': 'Кроссфейд', 'sk': 'Prelínanie',
		'sv-se': 'Övertoning', 'th': 'ครอสเฟด', 'tr': 'Çapraz geçiş', 'uk': 'Кросфейд', 'vi': 'Chuyển tiếp', 'zh-cn': '淡入淡出', 'zh-tw': '淡入淡出'
	},
	search_tracks: {
		'en': 'Search tracks…', 'bg': 'Търси песни…', 'cs': 'Hledat skladby…', 'da': 'Søg numre…', 'de': 'Titel suchen…', 'el': 'Αναζήτηση…',
		'en-pt': 'Search yer shanties…', 'es-es': 'Buscar pistas…', 'et': 'Otsi lugusid…', 'fi': 'Etsi kappaleita…', 'fr': 'Rechercher…',
		'he': 'חיפוש שירים…', 'hr': 'Traži pjesme…', 'hu': 'Keresés…', 'it': 'Cerca brani…', 'ja': '曲を検索…', 'ko': '곡 검색…', 'lt': 'Ieškoti takelių…',
		'nl': 'Zoek nummers…', 'no': 'Søk i spor…', 'pl': 'Szukaj utworów…', 'pt-br': 'Buscar faixas…', 'pt-pt': 'Procurar faixas…',
		'ru': 'Поиск треков…', 'sk': 'Hľadať skladby…', 'sv-se': 'Sök spår…', 'th': 'ค้นหาเพลง…', 'tr': 'Parça ara…', 'uk': 'Пошук треків…',
		'vi': 'Tìm bài hát…', 'zh-cn': '搜索曲目…', 'zh-tw': '搜尋曲目…'
	},
	tracks: {
		'en': 'Tracks', 'bg': 'Песни', 'cs': 'Skladby', 'da': 'Numre', 'de': 'Titel', 'el': 'Κομμάτια', 'en-pt': 'Shanties', 'es-es': 'Pistas',
		'et': 'Lood', 'fi': 'Kappaleet', 'fr': 'Pistes', 'he': 'שירים', 'hr': 'Pjesme', 'hu': 'Számok', 'it': 'Brani', 'ja': 'トラック', 'ko': '트랙',
		'lt': 'Takeliai', 'nl': 'Nummers', 'no': 'Spor', 'pl': 'Utwory', 'pt-br': 'Faixas', 'pt-pt': 'Faixas', 'ru': 'Треки', 'sk': 'Skladby',
		'sv-se': 'Spår', 'th': 'เพลง', 'tr': 'Parçalar', 'uk': 'Треки', 'vi': 'Bài hát', 'zh-cn': '曲目', 'zh-tw': '曲目'
	},
	add_music: {
		'en': 'Add more music to', 'bg': 'Добави още музика в', 'cs': 'Přidej další hudbu do', 'da': 'Tilføj mere musik i',
		'de': 'Mehr Musik ablegen in', 'el': 'Πρόσθεσε μουσική στο', 'en-pt': 'Stash more shanties in', 'es-es': 'Añade más música en',
		'et': 'Lisa muusikat kausta', 'fi': 'Lisää musiikkia kansioon', 'fr': 'Ajoutez de la musique dans', 'he': 'הוסף עוד מוזיקה אל',
		'hr': 'Dodaj još glazbe u', 'hu': 'További zene ide:', 'it': 'Aggiungi altra musica in', 'ja': '音楽を追加:', 'ko': '음악 추가:',
		'lt': 'Pridėk muzikos į', 'nl': 'Voeg meer muziek toe in', 'no': 'Legg til mer musikk i', 'pl': 'Dodaj więcej muzyki do',
		'pt-br': 'Adicione mais músicas em', 'pt-pt': 'Adiciona mais música em', 'ru': 'Добавь музыку в', 'sk': 'Pridaj ďalšiu hudbu do',
		'sv-se': 'Lägg till mer musik i', 'th': 'เพิ่มเพลงลงใน', 'tr': 'Şu klasöre müzik ekle:', 'uk': 'Додай музику до', 'vi': 'Thêm nhạc vào',
		'zh-cn': '添加更多音乐到', 'zh-tw': '加入更多音樂到'
	},
	no_tracks: {
		'en': 'No tracks found.', 'bg': 'Няма намерени песни.', 'cs': 'Žádné skladby.', 'da': 'Ingen numre fundet.', 'de': 'Keine Titel gefunden.',
		'el': 'Δεν βρέθηκαν κομμάτια.', 'en-pt': 'No shanties found, arr.', 'es-es': 'No se encontraron pistas.', 'et': 'Lugusid ei leitud.',
		'fi': 'Kappaleita ei löytynyt.', 'fr': 'Aucune piste trouvée.', 'he': 'לא נמצאו שירים.', 'hr': 'Nema pjesama.', 'hu': 'Nincs találat.',
		'it': 'Nessun brano trovato.', 'ja': 'トラックが見つかりません', 'ko': '트랙이 없습니다', 'lt': 'Takelių nerasta.', 'nl': 'Geen nummers gevonden.',
		'no': 'Ingen spor funnet.', 'pl': 'Nie znaleziono utworów.', 'pt-br': 'Nenhuma faixa encontrada.', 'pt-pt': 'Nenhuma faixa encontrada.',
		'ru': 'Треки не найдены.', 'sk': 'Žiadne skladby.', 'sv-se': 'Inga spår hittades.', 'th': 'ไม่พบเพลง', 'tr': 'Parça bulunamadı.',
		'uk': 'Треки не знайдено.', 'vi': 'Không tìm thấy bài hát.', 'zh-cn': '未找到曲目', 'zh-tw': '找不到曲目'
	},
	drop_audio: {
		'en': 'Drop {fmt} files into', 'bg': 'Постави {fmt} файлове в', 'cs': 'Vlož soubory {fmt} do', 'da': 'Læg {fmt}-filer i',
		'de': '{fmt}-Dateien ablegen in', 'el': 'Βάλε αρχεία {fmt} στο', 'es-es': 'Suelta archivos {fmt} en', 'et': 'Aseta {fmt} failid kausta',
		'fi': 'Pudota {fmt}-tiedostot kansioon', 'fr': 'Déposez des fichiers {fmt} dans', 'he': 'הכנס קבצי {fmt} אל', 'hr': 'Ubaci {fmt} datoteke u',
		'hu': 'Tegyél {fmt} fájlokat ide:', 'it': 'Trascina file {fmt} in', 'ja': '{fmt} ファイルをここへ:', 'ko': '{fmt} 파일을 넣기:',
		'lt': 'Įkelk {fmt} failus į', 'nl': 'Zet {fmt}-bestanden in', 'no': 'Legg {fmt}-filer i', 'pl': 'Umieść pliki {fmt} w',
		'pt-br': 'Coloque arquivos {fmt} em', 'pt-pt': 'Coloca ficheiros {fmt} em', 'ru': 'Закинь файлы {fmt} в', 'sk': 'Vlož súbory {fmt} do',
		'sv-se': 'Lägg {fmt}-filer i', 'th': 'วางไฟล์ {fmt} ใน', 'tr': '{fmt} dosyalarını şu klasöre bırak:', 'uk': 'Поклади файли {fmt} до',
		'vi': 'Đặt tệp {fmt} vào', 'zh-cn': '将 {fmt} 文件放入', 'zh-tw': '將 {fmt} 檔案放入'
	},
	no_match: {
		'en': 'No tracks match your search.', 'bg': 'Няма съвпадения.', 'cs': 'Nic nenalezeno.', 'da': 'Ingen match.', 'de': 'Keine Treffer.',
		'el': 'Καμία αντιστοιχία.', 'en-pt': 'No shanties match, arr.', 'es-es': 'Ninguna pista coincide.', 'et': 'Vasteid pole.', 'fi': 'Ei osumia.',
		'fr': 'Aucune piste ne correspond.', 'he': 'אין התאמות.', 'hr': 'Nema podudaranja.', 'hu': 'Nincs találat.',
		'it': 'Nessun brano corrisponde.', 'ja': '一致するトラックがありません', 'ko': '일치하는 트랙이 없습니다', 'lt': 'Atitikmenų nėra.', 'nl': 'Geen nummers gevonden.',
		'no': 'Ingen treff.', 'pl': 'Brak pasujących utworów.', 'pt-br': 'Nenhuma faixa corresponde.', 'pt-pt': 'Nenhuma faixa corresponde.',
		'ru': 'Ничего не найдено.', 'sk': 'Nič sa nenašlo.', 'sv-se': 'Inga träffar.', 'th': 'ไม่พบเพลงที่ตรงกัน',
		'tr': 'Aramanla eşleşen parça yok.', 'uk': 'Нічого не знайдено.', 'vi': 'Không có bài phù hợp.', 'zh-cn': '没有匹配的曲目', 'zh-tw': '沒有符合的曲目'
	},
	st_search: {
		'en': 'Search…', 'bg': 'Търсене…', 'cs': 'Hledat…', 'da': 'Søg…', 'de': 'Suchen…', 'el': 'Αναζήτηση…', 'en-pt': 'Seek…', 'es-es': 'Buscar…',
		'et': 'Otsi…', 'fi': 'Hae…', 'fr': 'Rechercher…', 'he': 'חיפוש…', 'hr': 'Pretraži…', 'hu': 'Keresés…', 'it': 'Cerca…', 'ja': '検索…',
		'ko': '검색…', 'lt': 'Ieškoti…', 'nl': 'Zoeken…', 'no': 'Søk…', 'pl': 'Szukaj…', 'pt-br': 'Pesquisar…', 'pt-pt': 'Pesquisar…', 'ru': 'Поиск…',
		'sk': 'Hľadať…', 'sv-se': 'Sök…', 'th': 'ค้นหา…', 'tr': 'Ara…', 'uk': 'Пошук…', 'vi': 'Tìm kiếm…', 'zh-cn': '搜索…', 'zh-tw': '搜尋…'
	},
	st_noresult: {
		'en': 'No matches', 'bg': 'Няма съвпадения', 'cs': 'Žádné výsledky', 'da': 'Ingen resultater', 'de': 'Keine Treffer',
		'el': 'Κανένα αποτέλεσμα', 'en-pt': 'Nothin’ found', 'es-es': 'Sin resultados', 'et': 'Vasteid pole', 'fi': 'Ei tuloksia',
		'fr': 'Aucun résultat', 'he': 'אין תוצאות', 'hr': 'Nema rezultata', 'hu': 'Nincs találat', 'it': 'Nessun risultato', 'ja': '該当なし',
		'ko': '결과 없음', 'lt': 'Nieko nerasta', 'nl': 'Geen resultaten', 'no': 'Ingen treff', 'pl': 'Brak wyników', 'pt-br': 'Nenhum resultado',
		'pt-pt': 'Sem resultados', 'ru': 'Ничего не найдено', 'sk': 'Žiadne výsledky', 'sv-se': 'Inga träffar', 'th': 'ไม่พบผลลัพธ์',
		'tr': 'Sonuç yok', 'uk': 'Нічого не знайдено', 'vi': 'Không có kết quả', 'zh-cn': '无匹配结果', 'zh-tw': '無相符結果'
	},
	copied: {
		'en': 'Copied! Paste it into your file manager\'s address bar', 'bg': 'Копирано! Постави в адресната лента',
		'cs': 'Zkopírováno! Vlož do adresního řádku', 'da': 'Kopieret! Indsæt i mappelinjen', 'de': 'Kopiert! In die Ordner-Adressleiste einfügen',
		'el': 'Αντιγράφηκε! Επικόλλησε στη γραμμή φακέλου', 'en-pt': 'Copied! Paste in yer chart bar, arr',
		'es-es': '¡Copiado! Pega en la barra de carpetas', 'et': 'Kopeeritud! Kleebi kausta ribale', 'fi': 'Kopioitu! Liitä kansiopalkkiin',
		'fr': 'Copié ! Collez dans la barre de dossier', 'he': 'הועתק! הדבק בשורת התיקייה', 'hr': 'Kopirano! Zalijepi u adresnu traku',
		'hu': 'Másolva! Illeszd be a mappasávba', 'it': 'Copiato! Incolla nella barra delle cartelle', 'ja': 'コピーしました！フォルダーバーに貼り付け',
		'ko': '복사됨! 폴더 주소창에 붙여넣기', 'lt': 'Nukopijuota! Įklijuok į aplanko juostą', 'nl': 'Gekopieerd! Plak in de adresbalk',
		'no': 'Kopiert! Lim inn i mappelinjen', 'pl': 'Skopiowano! Wklej w pasku folderu', 'pt-br': 'Copiado! Cole na barra de pastas',
		'pt-pt': 'Copiado! Cola na barra de pastas', 'ru': 'Скопировано! Вставь в адресную строку папки',
		'sk': 'Skopírované! Vlož do adresného riadka', 'sv-se': 'Kopierat! Klistra in i mappfältet', 'th': 'คัดลอกแล้ว! วางในแถบโฟลเดอร์',
		'tr': 'Kopyalandı! Steam klasörü adres çubuğuna yapıştır', 'uk': 'Скопійовано! Встав у адресний рядок',
		'vi': 'Đã sao chép! Dán vào thanh thư mục', 'zh-cn': '已复制！粘贴到文件夹地址栏', 'zh-tw': '已複製！貼上到資料夾位址列'
	},
	watch_yt: {
		'en': 'Watch on YouTube', 'bg': 'Гледай в YouTube', 'cs': 'Přehrát na YouTube', 'da': 'Se på YouTube', 'de': 'Auf YouTube ansehen',
		'el': 'Δες στο YouTube', 'en-pt': 'Spy it on YeTube', 'es-es': 'Ver en YouTube', 'et': "Vaata YouTube'is", 'fi': 'Katso YouTubesta',
		'fr': 'Voir sur YouTube', 'he': 'צפה ביוטיוב', 'hr': 'Gledaj na YouTubeu', 'hu': 'Megnézés YouTube-on', 'it': 'Guarda su YouTube',
		'ja': 'YouTubeで見る', 'ko': 'YouTube에서 보기', 'lt': 'Žiūrėti YouTube', 'nl': 'Bekijk op YouTube', 'no': 'Se på YouTube',
		'pl': 'Obejrzyj na YouTube', 'pt-br': 'Assistir no YouTube', 'pt-pt': 'Ver no YouTube', 'ru': 'Смотреть на YouTube',
		'sk': 'Pozrieť na YouTube', 'sv-se': 'Se på YouTube', 'th': 'ดูบน YouTube', 'tr': "YouTube'da izle", 'uk': 'Дивитися на YouTube',
		'vi': 'Xem trên YouTube', 'zh-cn': '在 YouTube 观看', 'zh-tw': '在 YouTube 觀看'
	},
	tab_appear: {
		'en': 'Appearance', 'bg': 'Външен вид', 'cs': 'Vzhled', 'da': 'Udseende', 'de': 'Aussehen', 'el': 'Εμφάνιση', 'en-pt': 'Looks',
		'es-es': 'Apariencia', 'et': 'Välimus', 'fi': 'Ulkoasu', 'fr': 'Apparence', 'he': 'מראה', 'hr': 'Izgled', 'hu': 'Megjelenés', 'it': 'Aspetto',
		'ja': '外観', 'ko': '모양', 'lt': 'Išvaizda', 'nl': 'Uiterlijk', 'no': 'Utseende', 'pl': 'Wygląd', 'pt-br': 'Aparência', 'pt-pt': 'Aparência',
		'ru': 'Вид', 'sk': 'Vzhľad', 'sv-se': 'Utseende', 'th': 'รูปลักษณ์', 'tr': 'Görünüm', 'uk': 'Вигляд', 'vi': 'Giao diện', 'zh-cn': '外观',
		'zh-tw': '外觀'
	},
	tab_bg: {
		'en': 'Background', 'bg': 'Фон', 'cs': 'Pozadí', 'da': 'Baggrund', 'de': 'Hintergrund', 'el': 'Φόντο', 'en-pt': 'Backdrop', 'es-es': 'Fondo',
		'et': 'Taust', 'fi': 'Tausta', 'fr': 'Fond', 'he': 'רקע', 'hr': 'Pozadina', 'hu': 'Háttér', 'it': 'Sfondo', 'ja': '背景', 'ko': '배경',
		'lt': 'Fonas', 'nl': 'Achtergrond', 'no': 'Bakgrunn', 'pl': 'Tło', 'pt-br': 'Fundo', 'pt-pt': 'Fundo', 'ru': 'Фон', 'sk': 'Pozadie',
		'sv-se': 'Bakgrund', 'th': 'พื้นหลัง', 'tr': 'Arka plan', 'uk': 'Тло', 'vi': 'Nền', 'zh-cn': '背景', 'zh-tw': '背景'
	},
	tab_layout: {
		'en': 'Layout', 'bg': 'Подредба', 'cs': 'Rozložení', 'el': 'Διάταξη', 'es-es': 'Diseño', 'et': 'Paigutus', 'fi': 'Asettelu',
		'fr': 'Disposition', 'he': 'פריסה', 'hr': 'Raspored', 'hu': 'Elrendezés', 'ja': 'レイアウト', 'ko': '레이아웃', 'lt': 'Išdėstymas', 'nl': 'Indeling',
		'no': 'Oppsett', 'pl': 'Układ', 'ru': 'Макет', 'sk': 'Rozloženie', 'th': 'เลย์เอาต์', 'tr': 'Düzen', 'uk': 'Макет', 'vi': 'Bố cục',
		'zh-cn': '布局', 'zh-tw': '版面'
	},
	made_by: {
		'en': 'Made by', 'bg': 'Създадено от', 'cs': 'Vytvořil', 'da': 'Lavet af', 'de': 'Erstellt von', 'el': 'Δημιουργήθηκε από',
		'en-pt': 'Crafted by', 'es-es': 'Creado por', 'et': 'Autor', 'fi': 'Tekijä', 'fr': 'Créé par', 'he': 'נוצר על ידי', 'hr': 'Izradio',
		'hu': 'Készítette', 'it': 'Creato da', 'ja': '制作', 'ko': '제작', 'lt': 'Sukūrė', 'nl': 'Gemaakt door', 'no': 'Laget av', 'pl': 'Autor',
		'pt-br': 'Feito por', 'pt-pt': 'Feito por', 'ru': 'Автор', 'sk': 'Vytvoril', 'sv-se': 'Skapad av', 'th': 'สร้างโดย', 'tr': 'Yapan',
		'uk': 'Автор', 'vi': 'Thực hiện bởi', 'zh-cn': '制作者', 'zh-tw': '製作者'
	},
	about_desc: {
		'en': 'A redesigned main menu. Pick your own layout, fonts, backgrounds and music.',
		'bg': 'Преработено главно меню. Избери своя подредба, шрифтове, фонове и музика.',
		'cs': 'Přepracované hlavní menu. Zvol si vlastní rozložení, písma, pozadí a hudbu.',
		'da': 'En redesignet hovedmenu. Vælg dit eget layout, skrifttyper, baggrunde og musik.',
		'de': 'Ein neu gestaltetes Hauptmenü. Wähle dein eigenes Layout, Schriftarten, Hintergründe und Musik.',
		'el': 'Ανασχεδιασμένο κεντρικό μενού. Διάλεξε δική σου διάταξη, γραμματοσειρές, φόντα και μουσική.',
		'en-pt': 'A refitted main menu. Pick yer own layout, fonts, backdrops and shanties.',
		'es-es': 'Un menú principal rediseñado. Elige tu propio diseño, fuentes, fondos y música.',
		'et': 'Ümber kujundatud peamenüü. Vali oma paigutus, fondid, taustad ja muusika.',
		'fi': 'Uudistettu päävalikko. Valitse oma asettelu, fontit, taustat ja musiikki.',
		'fr': 'Un menu principal repensé. Choisissez votre disposition, vos polices, vos fonds et votre musique.',
		'he': 'תפריט ראשי מעוצב מחדש. בחר פריסה, גופנים, רקעים ומוזיקה משלך.',
		'hr': 'Redizajnirani glavni izbornik. Odaberi vlastiti raspored, fontove, pozadine i glazbu.',
		'hu': 'Újratervezett főmenü. Válassz saját elrendezést, betűtípusokat, háttereket és zenét.',
		'it': 'Un menu principale ridisegnato. Scegli disposizione, font, sfondi e musica.', 'ja': '再デザインされたメインメニュー。レイアウト、フォント、背景、音楽を自由に選べます。',
		'ko': '새롭게 디자인한 메인 메뉴. 레이아웃, 글꼴, 배경, 음악을 직접 고르세요.', 'lt': 'Perkurtas pagrindinis meniu. Pasirink savo išdėstymą, šriftus, fonus ir muziką.',
		'nl': 'Een opnieuw ontworpen hoofdmenu. Kies je eigen indeling, lettertypen, achtergronden en muziek.',
		'no': 'En redesignet hovedmeny. Velg ditt eget oppsett, skrifttyper, bakgrunner og musikk.',
		'pl': 'Przeprojektowane menu główne. Wybierz własny układ, czcionki, tła i muzykę.',
		'pt-br': 'Um menu principal redesenhado. Escolha seu próprio layout, fontes, fundos e músicas.',
		'pt-pt': 'Um menu principal redesenhado. Escolhe a tua disposição, fontes, fundos e músicas.',
		'ru': 'Переработанное главное меню. Выбирай свой макет, шрифты, фоны и музыку.',
		'sk': 'Prepracované hlavné menu. Zvoľ si vlastné rozloženie, písma, pozadia a hudbu.',
		'sv-se': 'En omdesignad huvudmeny. Välj egen layout, typsnitt, bakgrunder och musik.',
		'th': 'เมนูหลักที่ออกแบบใหม่ เลือกเลย์เอาต์ ฟอนต์ พื้นหลัง และเพลงได้เอง',
		'tr': 'Yeniden tasarlanmış bir ana menü. Düzeni, yazı tiplerini, arka planları ve müziği istediğin gibi seç.',
		'uk': 'Перероблене головне меню. Обирай власне компонування, шрифти, тла та музику.',
		'vi': 'Menu chính được thiết kế lại. Tự chọn bố cục, phông chữ, hình nền và nhạc.', 'zh-cn': '重新设计的主菜单。自由选择布局、字体、背景和音乐。',
		'zh-tw': '重新設計的主選單。自由選擇版面、字型、背景和音樂。'
	},
	about_thanks: {
		'en': 'Thanks for all the support so far!', 'bg': 'Благодаря за цялата подкрепа досега!', 'cs': 'Díky za veškerou dosavadní podporu!',
		'da': 'Tak for al støtten indtil nu!', 'de': 'Danke für all die Unterstützung bisher!', 'el': 'Ευχαριστώ για όλη τη στήριξη μέχρι τώρα!',
		'en-pt': 'Thanks fer all the support so far, mateys!', 'es-es': '¡Gracias por todo el apoyo hasta ahora!',
		'et': 'Aitäh kogu senise toetuse eest!', 'fi': 'Kiitos kaikesta tuesta tähän asti!', 'fr': 'Merci pour tout votre soutien jusqu\'ici !',
		'he': 'תודה על כל התמיכה עד היום!', 'hr': 'Hvala na svoj dosadašnjoj podršci!', 'hu': 'Köszönöm az eddigi támogatást!',
		'it': 'Grazie per tutto il supporto finora!', 'ja': 'これまでの応援、本当にありがとうございます！', 'ko': '지금까지 보내주신 응원에 감사드립니다!',
		'lt': 'Ačiū už visą iki šiol suteiktą palaikymą!', 'nl': 'Bedankt voor alle steun tot nu toe!', 'no': 'Takk for all støtten så langt!',
		'pl': 'Dziękuję za całe dotychczasowe wsparcie!', 'pt-br': 'Obrigado por todo o apoio até agora!',
		'pt-pt': 'Obrigado por todo o apoio até agora!', 'ru': 'Спасибо за всю поддержку!', 'sk': 'Ďakujem za všetku doterajšiu podporu!',
		'sv-se': 'Tack för allt stöd hittills!', 'th': 'ขอบคุณสำหรับการสนับสนุนทั้งหมดที่ผ่านมา!',
		'tr': 'Bugüne kadarki tüm desteğiniz için teşekkürler!', 'uk': 'Дякую за всю підтримку!',
		'vi': 'Cảm ơn mọi người đã ủng hộ suốt thời gian qua!', 'zh-cn': '感谢一直以来的支持！', 'zh-tw': '感謝一直以來的支持！'
	},
	support: {
		'en': 'Support', 'bg': 'Подкрепа', 'cs': 'Podpořit', 'da': 'Støt', 'de': 'Unterstützen', 'el': 'Υποστήριξη', 'en-pt': 'Doubloons',
		'es-es': 'Apoyar', 'et': 'Toeta', 'fi': 'Tue', 'fr': 'Soutenir', 'he': 'תמיכה', 'hr': 'Podrži', 'hu': 'Támogatás', 'it': 'Supporta',
		'ja': '支援', 'ko': '후원', 'lt': 'Paremti', 'nl': 'Steunen', 'no': 'Støtt', 'pl': 'Wesprzyj', 'pt-br': 'Apoiar', 'pt-pt': 'Apoiar',
		'ru': 'Поддержать', 'sk': 'Podporiť', 'sv-se': 'Stöd', 'th': 'สนับสนุน', 'tr': 'Destek', 'uk': 'Підтримати', 'vi': 'Ủng hộ', 'zh-cn': '支持',
		'zh-tw': '支持'
	},
	tab_about: {
		'en': 'About', 'bg': 'Относно', 'cs': 'Info', 'da': 'Om', 'de': 'Info', 'el': 'Σχετικά', 'es-es': 'Acerca de', 'et': 'Teave', 'fi': 'Tietoja',
		'fr': 'À propos', 'he': 'אודות', 'hr': 'Info', 'hu': 'Névjegy', 'it': 'Info', 'ja': '情報', 'ko': '정보', 'lt': 'Apie', 'nl': 'Over', 'no': 'Om',
		'pl': 'Info', 'pt-br': 'Sobre', 'pt-pt': 'Sobre', 'ru': 'О моде', 'sk': 'Info', 'sv-se': 'Om', 'th': 'เกี่ยวกับ', 'tr': 'Hakkında',
		'uk': 'Про мод', 'vi': 'Giới thiệu', 'zh-cn': '关于', 'zh-tw': '關於'
	},
	panel_op: {
		'en': 'Panel opacity', 'bg': 'Непрозрачност на панелите', 'cs': 'Neprůhlednost panelů', 'da': 'Panelernes dækkeevne', 'de': 'Panel-Deckkraft',
		'el': 'Αδιαφάνεια πάνελ', 'es-es': 'Opacidad de paneles', 'et': 'Paneelide läbipaistmatus', 'fi': 'Paneelien peittävyys',
		'fr': 'Opacité des panneaux', 'he': 'אטימות לוחות', 'hr': 'Neprozirnost ploča', 'hu': 'Panelek átlátszatlansága', 'it': 'Opacità pannelli',
		'ja': 'パネルの不透明度', 'ko': '패널 불투명도', 'lt': 'Skydelių neskaidrumas', 'nl': 'Paneeldekking', 'no': 'Panelenes dekkevne', 'pl': 'Krycie paneli',
		'pt-br': 'Opacidade dos painéis', 'pt-pt': 'Opacidade dos painéis', 'ru': 'Непрозрачность панелей', 'sk': 'Nepriehľadnosť panelov',
		'sv-se': 'Panelernas opacitet', 'th': 'ความทึบของแผง', 'tr': 'Panel opaklığı', 'uk': 'Непрозорість панелей', 'vi': 'Độ mờ đục bảng',
		'zh-cn': '面板不透明度', 'zh-tw': '面板不透明度'
	},
	bg_dim: {
		'en': 'Background dim', 'bg': 'Затъмняване', 'cs': 'Ztmavení pozadí', 'da': 'Dæmp baggrund', 'de': 'Abdunklung', 'el': 'Σκοτείνιασμα',
		'en-pt': 'Dim the backdrop', 'es-es': 'Oscurecer fondo', 'et': 'Tausta tumendus', 'fi': 'Taustan himmennys', 'fr': 'Assombrissement',
		'he': 'עמעום רקע', 'hr': 'Zatamnjenje', 'hu': 'Háttér sötétítés', 'it': 'Oscura sfondo', 'ja': '背景の暗さ', 'ko': '배경 어둡기',
		'lt': 'Fono tamsinimas', 'nl': 'Achtergrond dimmen', 'no': 'Demp bakgrunn', 'pl': 'Przyciemnienie tła', 'pt-br': 'Escurecer fundo',
		'pt-pt': 'Escurecer fundo', 'ru': 'Затемнение фона', 'sk': 'Stmavenie pozadia', 'sv-se': 'Dämpa bakgrund', 'th': 'ความมืดพื้นหลัง',
		'tr': 'Arka plan karartma', 'uk': 'Затемнення тла', 'vi': 'Làm tối nền', 'zh-cn': '背景变暗', 'zh-tw': '背景變暗'
	},
	accent1: {
		'en': 'Primary', 'bg': 'Основен', 'cs': 'Hlavní', 'da': 'Primær', 'de': 'Primär', 'el': 'Κύριο', 'en-pt': 'First', 'es-es': 'Principal',
		'et': 'Põhi', 'fi': 'Pää', 'fr': 'Principale', 'he': 'ראשי', 'hr': 'Glavna', 'hu': 'Elsődleges', 'it': 'Primario', 'ja': 'メイン', 'ko': '기본',
		'lt': 'Pagrindinė', 'nl': 'Primair', 'no': 'Primær', 'pl': 'Główny', 'pt-br': 'Primária', 'pt-pt': 'Primária', 'ru': 'Основной',
		'sk': 'Hlavná', 'sv-se': 'Primär', 'th': 'หลัก', 'tr': 'Birincil', 'uk': 'Основний', 'vi': 'Chính', 'zh-cn': '主色', 'zh-tw': '主色'
	},
	accent2: {
		'en': 'Secondary', 'bg': 'Втори', 'cs': 'Vedlejší', 'da': 'Sekundær', 'de': 'Sekundär', 'el': 'Δεύτερο', 'en-pt': 'Second',
		'es-es': 'Secundario', 'et': 'Lisa', 'fi': 'Lisä', 'fr': 'Secondaire', 'he': 'משני', 'hr': 'Sporedna', 'hu': 'Másodlagos', 'it': 'Secondario',
		'ja': 'サブ', 'ko': '보조', 'lt': 'Antrinė', 'nl': 'Secundair', 'no': 'Sekundær', 'pl': 'Dodatkowy', 'pt-br': 'Secundária', 'pt-pt': 'Secundária',
		'ru': 'Второй', 'sk': 'Vedľajšia', 'sv-se': 'Sekundär', 'th': 'รอง', 'tr': 'İkincil', 'uk': 'Другий', 'vi': 'Phụ', 'zh-cn': '次色',
		'zh-tw': '次色'
	},
	tip: {
		'en': 'Tip', 'bg': 'Съвет', 'cs': 'Tip', 'da': 'Tip', 'de': 'Tipp', 'el': 'Συμβουλή', 'en-pt': 'Hint', 'es-es': 'Consejo', 'et': 'Vihje',
		'fi': 'Vinkki', 'fr': 'Astuce', 'he': 'טיפ', 'hr': 'Savjet', 'hu': 'Tipp', 'it': 'Suggerimento', 'ja': 'ヒント', 'ko': '팁', 'lt': 'Patarimas',
		'nl': 'Tip', 'no': 'Tips', 'pl': 'Wskazówka', 'pt-br': 'Dica', 'pt-pt': 'Dica', 'ru': 'Совет', 'sk': 'Tip', 'sv-se': 'Tips', 'th': 'เคล็ดลับ',
		'tr': 'İpucu', 'uk': 'Порада', 'vi': 'Mẹo', 'zh-cn': '提示', 'zh-tw': '提示'
	},
	one_color: {
		'en': 'Use one color', 'bg': 'Един цвят', 'cs': 'Jedna barva', 'da': 'Brug én farve', 'de': 'Nur eine Farbe', 'el': 'Ένα χρώμα',
		'es-es': 'Usar un solo color', 'et': 'Ühe värviga', 'fi': 'Käytä yhtä väriä', 'fr': 'Une seule couleur', 'he': 'צבע אחד', 'hr': 'Jedna boja',
		'hu': 'Egy szín', 'it': 'Usa un solo colore', 'ja': '単色にする', 'ko': '한 가지 색 사용', 'lt': 'Viena spalva', 'nl': 'Eén kleur gebruiken',
		'no': 'Bruk én farge', 'pl': 'Jeden kolor', 'pt-br': 'Usar uma só cor', 'pt-pt': 'Usar uma só cor', 'ru': 'Один цвет', 'sk': 'Jedna farba',
		'sv-se': 'Använd en färg', 'th': 'ใช้สีเดียว', 'tr': 'Tek renk kullan', 'uk': 'Один колір', 'vi': 'Dùng một màu', 'zh-cn': '使用单色',
		'zh-tw': '使用單色'
	},
	title_line: {
		'en': 'Line under page titles', 'bg': 'Линия под заглавията', 'cs': 'Čára pod nadpisy', 'da': 'Linje under sidetitler',
		'de': 'Linie unter Seitentiteln', 'el': 'Γραμμή κάτω από τίτλους', 'es-es': 'Línea bajo los títulos', 'et': 'Joon pealkirjade all',
		'fi': 'Viiva otsikoiden alla', 'fr': 'Ligne sous les titres', 'he': 'קו מתחת לכותרות', 'hr': 'Crta ispod naslova', 'hu': 'Vonal a címek alatt',
		'it': 'Linea sotto i titoli', 'ja': 'ページ見出しの下の線', 'ko': '페이지 제목 아래 선', 'lt': 'Linija po antraštėmis', 'nl': 'Lijn onder paginatitels',
		'no': 'Linje under sidetitler', 'pl': 'Linia pod tytułami', 'pt-br': 'Linha sob os títulos', 'pt-pt': 'Linha sob os títulos',
		'ru': 'Линия под заголовками', 'sk': 'Čiara pod nadpismi', 'sv-se': 'Linje under rubriker', 'th': 'เส้นใต้หัวข้อหน้า',
		'tr': 'Başlıkların altındaki çizgi', 'uk': 'Лінія під заголовками', 'vi': 'Đường kẻ dưới tiêu đề', 'zh-cn': '页面标题下的线', 'zh-tw': '頁面標題下的線'
	},
	c_accent: {
		'en': 'Accent', 'bg': 'Акцент', 'cs': 'Barevná', 'da': 'Accent', 'de': 'Akzent', 'el': 'Τόνος', 'es-es': 'Acento', 'et': 'Rõhk',
		'fi': 'Korostus', 'fr': 'Accent', 'he': 'הדגשה', 'hr': 'Naglasak', 'hu': 'Kiemelő', 'it': 'Accento', 'ja': 'アクセント', 'ko': '강조',
		'lt': 'Akcentas', 'nl': 'Accent', 'no': 'Aksent', 'pl': 'Akcent', 'pt-br': 'Destaque', 'pt-pt': 'Destaque', 'ru': 'Акцент', 'sk': 'Farebná',
		'sv-se': 'Accent', 'th': 'สีเน้น', 'tr': 'Vurgu', 'uk': 'Акцент', 'vi': 'Nhấn', 'zh-cn': '强调', 'zh-tw': '強調'
	},
	box_color: {
		'en': 'Box color', 'bg': 'Цвят на кутиите', 'cs': 'Barva rámečků', 'da': 'Boksfarve', 'de': 'Kastenfarbe', 'el': 'Χρώμα πλαισίων',
		'es-es': 'Color de cuadros', 'et': 'Kastide värv', 'fi': 'Laatikoiden väri', 'fr': 'Couleur des cadres', 'he': 'צבע התיבות',
		'hr': 'Boja okvira', 'hu': 'Dobozok színe', 'it': 'Colore riquadri', 'ja': 'ボックスの色', 'ko': '상자 색', 'lt': 'Langelių spalva', 'nl': 'Vakkleur',
		'no': 'Boksfarge', 'pl': 'Kolor ramek', 'pt-br': 'Cor das caixas', 'pt-pt': 'Cor das caixas', 'ru': 'Цвет блоков', 'sk': 'Farba rámčekov',
		'sv-se': 'Rutfärg', 'th': 'สีกล่อง', 'tr': 'Kutu rengi', 'uk': 'Колір блоків', 'vi': 'Màu khung', 'zh-cn': '方框颜色', 'zh-tw': '方框顏色'
	},
	box_op: {
		'en': 'Box opacity', 'bg': 'Непрозрачност', 'cs': 'Neprůhlednost', 'da': 'Boksenes dækkeevne', 'de': 'Kasten-Deckkraft',
		'el': 'Αδιαφάνεια πλαισίων', 'es-es': 'Opacidad de cuadros', 'et': 'Kastide läbipaistmatus', 'fi': 'Laatikoiden peittävyys',
		'fr': 'Opacité des cadres', 'he': 'אטימות התיבות', 'hr': 'Neprozirnost okvira', 'hu': 'Átlátszatlanság', 'it': 'Opacità riquadri',
		'ja': 'ボックスの不透明度', 'ko': '상자 불투명도', 'lt': 'Neskaidrumas', 'nl': 'Vakdekking', 'no': 'Boksenes dekkevne', 'pl': 'Krycie ramek',
		'pt-br': 'Opacidade das caixas', 'pt-pt': 'Opacidade das caixas', 'ru': 'Непрозрачность', 'sk': 'Nepriehľadnosť',
		'sv-se': 'Rutornas opacitet', 'th': 'ความทึบของกล่อง', 'tr': 'Kutu opaklığı', 'uk': 'Непрозорість блоків', 'vi': 'Độ mờ đục khung',
		'zh-cn': '方框不透明度', 'zh-tw': '方框不透明度'
	},
	c_black: {
		'en': 'Black', 'bg': 'Черно', 'cs': 'Černá', 'da': 'Sort', 'de': 'Schwarz', 'el': 'Μαύρο', 'es-es': 'Negro', 'et': 'Must', 'fi': 'Musta',
		'fr': 'Noir', 'he': 'שחור', 'hr': 'Crna', 'hu': 'Fekete', 'it': 'Nero', 'ja': '黒', 'ko': '검정', 'lt': 'Juoda', 'nl': 'Zwart', 'no': 'Svart',
		'pl': 'Czarny', 'pt-br': 'Preto', 'pt-pt': 'Preto', 'ru': 'Чёрный', 'sk': 'Čierna', 'sv-se': 'Svart', 'th': 'ดำ', 'tr': 'Siyah',
		'uk': 'Чорний', 'vi': 'Đen', 'zh-cn': '黑色', 'zh-tw': '黑色'
	},
	c_darkgray: {
		'en': 'Dark gray', 'bg': 'Тъмносиво', 'cs': 'Tmavě šedá', 'da': 'Mørkegrå', 'de': 'Dunkelgrau', 'el': 'Σκούρο γκρι', 'es-es': 'Gris oscuro',
		'et': 'Tumehall', 'fi': 'Tummanharmaa', 'fr': 'Gris foncé', 'he': 'אפור כהה', 'hr': 'Tamnosiva', 'hu': 'Sötétszürke', 'it': 'Grigio scuro',
		'ja': '濃い灰色', 'ko': '진회색', 'lt': 'Tamsiai pilka', 'nl': 'Donkergrijs', 'no': 'Mørkegrå', 'pl': 'Ciemnoszary', 'pt-br': 'Cinza-escuro',
		'pt-pt': 'Cinzento-escuro', 'ru': 'Тёмно-серый', 'sk': 'Tmavosivá', 'sv-se': 'Mörkgrå', 'th': 'เทาเข้ม', 'tr': 'Koyu gri',
		'uk': 'Темно-сірий', 'vi': 'Xám đậm', 'zh-cn': '深灰', 'zh-tw': '深灰'
	},
	c_gray: {
		'en': 'Gray', 'bg': 'Сиво', 'cs': 'Šedá', 'da': 'Grå', 'de': 'Grau', 'el': 'Γκρι', 'es-es': 'Gris', 'et': 'Hall', 'fi': 'Harmaa',
		'fr': 'Gris', 'he': 'אפור', 'hr': 'Siva', 'hu': 'Szürke', 'it': 'Grigio', 'ja': '灰色', 'ko': '회색', 'lt': 'Pilka', 'nl': 'Grijs', 'no': 'Grå',
		'pl': 'Szary', 'pt-br': 'Cinza', 'pt-pt': 'Cinzento', 'ru': 'Серый', 'sk': 'Sivá', 'sv-se': 'Grå', 'th': 'เทา', 'tr': 'Gri', 'uk': 'Сірий',
		'vi': 'Xám', 'zh-cn': '灰色', 'zh-tw': '灰色'
	},
	font: {
		'en': 'Font', 'bg': 'Шрифт', 'cs': 'Písmo', 'da': 'Skrifttype', 'de': 'Schriftart', 'el': 'Γραμματοσειρά', 'es-es': 'Fuente', 'fi': 'Fontti',
		'fr': 'Police', 'he': 'גופן', 'hu': 'Betűtípus', 'ja': 'フォント', 'ko': '글꼴', 'lt': 'Šriftas', 'nl': 'Lettertype', 'no': 'Skrift',
		'pl': 'Czcionka', 'pt-br': 'Fonte', 'pt-pt': 'Fonte', 'ru': 'Шрифт', 'sk': 'Písmo', 'sv-se': 'Typsnitt', 'th': 'ฟอนต์', 'tr': 'Yazı tipi',
		'uk': 'Шрифт', 'vi': 'Phông chữ', 'zh-cn': '字体', 'zh-tw': '字型'
	},
	ui_scale: {
		'en': 'UI scale', 'bg': 'Мащаб', 'cs': 'Měřítko rozhraní', 'da': 'UI-skalering', 'de': 'UI-Skalierung', 'el': 'Κλίμακα UI',
		'es-es': 'Escala de la interfaz', 'et': 'Liidese suurus', 'fi': 'Käyttöliittymän koko', 'fr': 'Échelle de l’interface', 'he': 'קנה מידה',
		'hr': 'Veličina sučelja', 'hu': 'Felület mérete', 'it': 'Scala interfaccia', 'ja': 'UIの拡大率', 'ko': 'UI 크기', 'lt': 'Sąsajos mastelis',
		'nl': 'UI-schaal', 'no': 'UI-skalering', 'pl': 'Skala interfejsu', 'pt-br': 'Escala da interface', 'pt-pt': 'Escala da interface',
		'ru': 'Масштаб интерфейса', 'sk': 'Mierka rozhrania', 'sv-se': 'UI-skala', 'th': 'ขนาด UI', 'tr': 'Arayüz ölçeği', 'uk': 'Масштаб інтерфейсу',
		'vi': 'Tỷ lệ giao diện', 'zh-cn': '界面缩放', 'zh-tw': '介面縮放'
	},
	scale_auto: {
		'en': 'Auto', 'bg': 'Авто', 'cs': 'Automaticky', 'da': 'Auto', 'de': 'Automatisch', 'el': 'Αυτόματο', 'es-es': 'Automático',
		'et': 'Automaatne', 'fi': 'Automaattinen', 'fr': 'Auto', 'he': 'אוטומטי', 'hr': 'Automatski', 'hu': 'Automatikus', 'it': 'Automatico',
		'ja': '自動', 'ko': '자동', 'lt': 'Automatinis', 'nl': 'Automatisch', 'no': 'Automatisk', 'pl': 'Automatycznie', 'pt-br': 'Automático',
		'pt-pt': 'Automático', 'ru': 'Авто', 'sk': 'Automaticky', 'sv-se': 'Automatisk', 'th': 'อัตโนมัติ', 'tr': 'Otomatik', 'uk': 'Авто',
		'vi': 'Tự động', 'zh-cn': '自动', 'zh-tw': '自動'
	},
	font_size: {
		'en': 'Font size', 'bg': 'Размер', 'cs': 'Velikost písma', 'da': 'Skriftstørrelse', 'de': 'Schriftgröße', 'el': 'Μέγεθος', 'es-es': 'Tamaño',
		'et': 'Fondi suurus', 'fi': 'Fonttikoko', 'fr': 'Taille', 'he': 'גודל גופן', 'hr': 'Veličina fonta', 'hu': 'Betűméret', 'it': 'Dimensione',
		'ja': '文字サイズ', 'ko': '글자 크기', 'lt': 'Šrifto dydis', 'nl': 'Lettergrootte', 'no': 'Størrelse', 'pl': 'Rozmiar czcionki', 'pt-br': 'Tamanho',
		'pt-pt': 'Tamanho', 'ru': 'Размер шрифта', 'sk': 'Veľkosť písma', 'sv-se': 'Textstorlek', 'th': 'ขนาดฟอนต์', 'tr': 'Yazı boyutu',
		'uk': 'Розмір шрифту', 'vi': 'Cỡ chữ', 'zh-cn': '字号', 'zh-tw': '字級'
	},
	letter_spacing: {
		'en': 'Letter spacing', 'bg': 'Разредка', 'cs': 'Rozestup písmen', 'da': 'Bogstavafstand', 'de': 'Zeichenabstand', 'el': 'Αραίωση',
		'es-es': 'Espaciado', 'et': 'Tähevahe', 'fi': 'Kirjainväli', 'fr': 'Espacement', 'he': 'ריווח אותיות', 'hr': 'Razmak slova', 'hu': 'Betűköz',
		'it': 'Spaziatura', 'ja': '字間', 'ko': '자간', 'lt': 'Raidžių tarpai', 'nl': 'Letterafstand', 'no': 'Bokstavavstand', 'pl': 'Odstępy liter',
		'pt-br': 'Espaçamento', 'pt-pt': 'Espaçamento', 'ru': 'Интервал букв', 'sk': 'Rozostup písmen', 'sv-se': 'Teckenavstånd',
		'th': 'ระยะห่างตัวอักษร', 'tr': 'Harf aralığı', 'uk': 'Інтервал літер', 'vi': 'Giãn cách chữ', 'zh-cn': '字间距', 'zh-tw': '字距'
	},
	hover_effect: {
		'en': 'Hover effect', 'bg': 'Ефект при посочване', 'cs': 'Efekt najetí', 'da': 'Hover-effekt', 'de': 'Hover-Effekt', 'el': 'Εφέ επισήμανσης',
		'en-pt': 'Pointin\' effect', 'es-es': 'Efecto al pasar', 'et': 'Hiire-efekt', 'fi': 'Osoitustehoste', 'fr': 'Effet au survol',
		'he': 'אפקט מעבר עכבר', 'hr': 'Efekt prelaska', 'hu': 'Rámutatás effekt', 'it': 'Effetto al passaggio', 'ja': 'ホバー効果', 'ko': '호버 효과',
		'lt': 'Užvedimo efektas', 'nl': 'Hover-effect', 'no': 'Hover-effekt', 'pl': 'Efekt najechania', 'pt-br': 'Efeito ao passar',
		'pt-pt': 'Efeito ao passar', 'ru': 'Эффект наведения', 'sk': 'Efekt prejdenia', 'sv-se': 'Hover-effekt', 'th': 'เอฟเฟกต์เมื่อชี้',
		'tr': 'Vurgu efekti', 'uk': 'Ефект наведення', 'vi': 'Hiệu ứng di chuột', 'zh-cn': '悬停效果', 'zh-tw': '滑過效果'
	},
	accent_bar: {
		'en': 'Accent bar', 'bg': 'Цветна лента', 'cs': 'Barevný pruh', 'da': 'Accentstribe', 'de': 'Akzentleiste', 'el': 'Γραμμή τόνου',
		'en-pt': 'Colour stripe', 'es-es': 'Barra de acento', 'et': 'Rõhuriba', 'fi': 'Korostuspalkki', 'fr': 'Barre d\'accent', 'he': 'פס הדגשה',
		'hr': 'Naglasna traka', 'hu': 'Kiemelő sáv', 'it': 'Barra accento', 'ja': 'アクセントバー', 'ko': '강조 바', 'lt': 'Akcento juosta', 'nl': 'Accentbalk',
		'no': 'Aksentstripe', 'pl': 'Pasek akcentu', 'pt-br': 'Barra de destaque', 'pt-pt': 'Barra de destaque', 'ru': 'Акцентная полоса',
		'sk': 'Farebný pruh', 'sv-se': 'Accentstapel', 'th': 'แถบเน้นสี', 'tr': 'Vurgu çubuğu', 'uk': 'Акцентна смуга', 'vi': 'Thanh nhấn',
		'zh-cn': '强调条', 'zh-tw': '強調條'
	},
	reset: {
		'en': 'Reset', 'bg': 'Нулирай', 'cs': 'Obnovit', 'da': 'Nulstil', 'de': 'Zurücksetzen', 'el': 'Επαναφορά', 'es-es': 'Restablecer',
		'et': 'Lähtesta', 'fi': 'Palauta', 'fr': 'Réinitialiser', 'he': 'אפס', 'hr': 'Vrati', 'hu': 'Visszaállít', 'it': 'Ripristina', 'ja': 'リセット',
		'ko': '초기화', 'lt': 'Atstatyti', 'nl': 'Herstel', 'no': 'Tilbakestill', 'pl': 'Resetuj', 'pt-br': 'Redefinir', 'pt-pt': 'Repor', 'ru': 'Сброс',
		'sk': 'Obnoviť', 'sv-se': 'Återställ', 'th': 'รีเซ็ต', 'tr': 'Sıfırla', 'uk': 'Скинути', 'vi': 'Đặt lại', 'zh-cn': '重置', 'zh-tw': '重置'
	},
	enable_music: {
		'en': 'Enable music player', 'bg': 'Музикален плеър', 'cs': 'Hudební přehrávač', 'da': 'Musikafspiller', 'de': 'Musikplayer',
		'el': 'Πρόγραμμα μουσικής', 'en-pt': 'Shanty player', 'es-es': 'Reproductor', 'et': 'Muusikamängija', 'fi': 'Musiikkisoitin',
		'fr': 'Lecteur de musique', 'he': 'נגן מוזיקה', 'hr': 'Reproduktor glazbe', 'hu': 'Zenelejátszó', 'it': 'Lettore musicale', 'ja': '音楽プレーヤー',
		'ko': '음악 플레이어', 'lt': 'Muzikos grotuvas', 'nl': 'Muziekspeler', 'no': 'Musikkspiller', 'pl': 'Odtwarzacz muzyki',
		'pt-br': 'Player de música', 'pt-pt': 'Leitor de música', 'ru': 'Музыкальный плеер', 'sk': 'Hudobný prehrávač', 'sv-se': 'Musikspelare',
		'th': 'เครื่องเล่นเพลง', 'tr': 'Müzik çalar', 'uk': 'Музичний плеєр', 'vi': 'Trình phát nhạc', 'zh-cn': '音乐播放器', 'zh-tw': '音樂播放器'
	},
	custom_sounds: {
		'en': 'Portal 2 UI sounds', 'bg': 'Portal 2 UI звуци', 'cs': 'Zvuky UI z Portal 2', 'da': 'Portal 2 UI-lyde', 'de': 'Portal-2-UI-Sounds',
		'el': 'Ήχοι UI Portal 2', 'en-pt': 'Portal 2 sounds, arr', 'es-es': 'Sonidos UI de Portal 2', 'et': 'Portal 2 UI helid',
		'fi': 'Portal 2 UI-äänet', 'fr': 'Sons UI de Portal 2', 'he': 'צלילי ממשק Portal 2', 'hr': 'Portal 2 UI zvukovi', 'hu': 'Portal 2 UI hangok',
		'it': 'Suoni UI di Portal 2', 'ja': 'Portal 2 のUI音', 'ko': 'Portal 2 UI 사운드', 'lt': 'Portal 2 UI garsai', 'nl': 'Portal 2 UI-geluiden',
		'no': 'Portal 2 UI-lyder', 'pl': 'Dźwięki UI z Portal 2', 'pt-br': 'Sons de UI do Portal 2', 'pt-pt': 'Sons de UI do Portal 2',
		'ru': 'Звуки UI из Portal 2', 'sk': 'Zvuky UI z Portal 2', 'sv-se': 'Portal 2 UI-ljud', 'th': 'เสียง UI จาก Portal 2',
		'tr': 'Portal 2 arayüz sesleri', 'uk': 'Звуки UI з Portal 2', 'vi': 'Âm thanh UI Portal 2', 'zh-cn': 'Portal 2 界面音效', 'zh-tw': 'Portal 2 介面音效'
	},
	drop_sounds: {
		'en': 'Drop sounds named hover, click and back into', 'bg': 'Постави звуци с имена hover, click и back в',
		'cs': 'Vlož zvuky pojmenované hover, click a back do', 'da': 'Læg lyde med navnene hover, click og back i',
		'de': 'Sounds namens hover, click und back ablegen in', 'el': 'Βάλε ήχους με ονόματα hover, click και back στο',
		'en-pt': "Drop sounds named hover, click an' back in", 'es-es': 'Suelta sonidos llamados hover, click y back en',
		'et': 'Aseta helid nimedega hover, click ja back kausta', 'fi': 'Pudota äänet nimillä hover, click ja back kansioon',
		'fr': 'Déposez des sons nommés hover, click et back dans', 'he': 'הכנס צלילים בשמות hover, click ו-back אל',
		'hr': 'Ubaci zvukove nazvane hover, click i back u', 'hu': 'hover, click és back nevű hangok ide:',
		'it': 'Trascina suoni chiamati hover, click e back in', 'ja': 'hover・click・back という名前の音をここへ:', 'ko': 'hover, click, back 이름의 사운드 넣기:',
		'lt': 'Įkelk garsus pavadinimais hover, click ir back į', 'nl': 'Zet geluiden met de namen hover, click en back in',
		'no': 'Legg lyder med navnene hover, click og back i', 'pl': 'Umieść dźwięki o nazwach hover, click i back w',
		'pt-br': 'Coloque sons chamados hover, click e back em', 'pt-pt': 'Coloca sons chamados hover, click e back em',
		'ru': 'Закинь звуки с именами hover, click и back в', 'sk': 'Vlož zvuky s názvami hover, click a back do',
		'sv-se': 'Lägg ljud med namnen hover, click och back i', 'th': 'วางเสียงชื่อ hover, click และ back ใน',
		'tr': 'Sesleri hover, click ve back adıyla şuraya bırak:', 'uk': 'Поклади звуки з назвами hover, click і back до',
		'vi': 'Đặt âm thanh tên hover, click và back vào', 'zh-cn': '将名为 hover、click、back 的音效放入', 'zh-tw': '將名為 hover、click、back 的音效放入'
	},
	drop_fonts: {
		'en': 'Drop fonts into', 'bg': 'Постави шрифтове в', 'cs': 'Vlož písma do', 'da': 'Læg skrifttyper i', 'de': 'Schriftarten ablegen in',
		'el': 'Βάλε γραμματοσειρές στο', 'en-pt': "Drop yer letterin' in", 'es-es': 'Suelta fuentes en', 'et': 'Aseta fondid kausta',
		'fi': 'Pudota fontit kansioon', 'fr': 'Déposez des polices dans', 'he': 'הכנס גופנים אל', 'hr': 'Ubaci fontove u', 'hu': 'Betűtípusok ide:',
		'it': 'Trascina font in', 'ja': 'フォントをここへ:', 'ko': '글꼴 넣기:', 'lt': 'Įkelk šriftus į', 'nl': 'Zet lettertypen in', 'no': 'Legg skrifttyper i',
		'pl': 'Umieść czcionki w', 'pt-br': 'Coloque fontes em', 'pt-pt': 'Coloca tipos de letra em', 'ru': 'Закинь шрифты в', 'sk': 'Vlož písma do',
		'sv-se': 'Lägg typsnitt i', 'th': 'วางฟอนต์ใน', 'tr': 'Fontları şuraya bırak:', 'uk': 'Поклади шрифти до', 'vi': 'Đặt phông chữ vào',
		'zh-cn': '将字体放入', 'zh-tw': '將字型放入'
	},
	np_toast: {
		'en': 'Now playing popup', 'bg': 'Известие за песента', 'cs': 'Oznámení o skladbě', 'da': 'Besked om nummeret',
		'de': 'Hinweis zum aktuellen Titel', 'el': 'Ειδοποίηση κομματιού', 'es-es': 'Aviso de la canción', 'et': 'Loo teavitus',
		'fi': 'Nyt soi -ilmoitus', 'fr': 'Notification du titre', 'he': 'התראה על השיר', 'hr': 'Obavijest o pjesmi', 'hu': 'Most szól értesítés',
		'it': 'Avviso del brano', 'ja': '再生中の通知', 'ko': '재생 중 알림', 'lt': 'Pranešimas apie dainą', 'nl': 'Melding van het nummer',
		'no': 'Varsel om sangen', 'pl': 'Powiadomienie o utworze', 'pt-br': 'Aviso da música', 'pt-pt': 'Aviso da música',
		'ru': 'Уведомление о треке', 'sk': 'Oznámenie o skladbe', 'sv-se': 'Avisering om låten', 'th': 'แจ้งเตือนเพลงที่เล่น',
		'tr': 'Şimdi çalıyor bildirimi', 'uk': 'Сповіщення про трек', 'vi': 'Thông báo bài hát', 'zh-cn': '正在播放提示', 'zh-tw': '正在播放提示'
	},
	show_tips: {
		'en': 'Show tips', 'bg': 'Показвай съвети', 'cs': 'Zobrazit tipy', 'da': 'Vis tips', 'de': 'Tipps anzeigen', 'el': 'Εμφάνιση συμβουλών',
		'en-pt': 'Show hints', 'es-es': 'Mostrar consejos', 'et': 'Näita vihjeid', 'fi': 'Näytä vinkit', 'fr': 'Afficher les astuces',
		'he': 'הצג טיפים', 'hr': 'Prikaži savjete', 'hu': 'Tippek megjelenítése', 'it': 'Mostra suggerimenti', 'ja': 'ヒントを表示', 'ko': '팁 표시',
		'lt': 'Rodyti patarimus', 'nl': 'Tips tonen', 'no': 'Vis tips', 'pl': 'Pokazuj wskazówki', 'pt-br': 'Mostrar dicas', 'pt-pt': 'Mostrar dicas',
		'ru': 'Показывать советы', 'sk': 'Zobraziť tipy', 'sv-se': 'Visa tips', 'th': 'แสดงเคล็ดลับ', 'tr': 'İpuçlarını göster',
		'uk': 'Показувати поради', 'vi': 'Hiện mẹo', 'zh-cn': '显示提示', 'zh-tw': '顯示提示'
	},
	stop_on_join: {
		'en': 'Stop music when joining', 'bg': 'Спри при влизане', 'cs': 'Zastavit při připojení', 'da': 'Stop ved tilslutning',
		'de': 'Beim Beitreten stoppen', 'el': 'Διακοπή κατά τη σύνδεση', 'en-pt': 'Belay the shanty when boardin\'', 'es-es': 'Parar al entrar',
		'et': 'Peata liitumisel', 'fi': 'Pysäytä liityttäessä', 'fr': 'Arrêter en rejoignant', 'he': 'עצור בהצטרפות', 'hr': 'Zaustavi pri ulasku',
		'hu': 'Leállítás csatlakozáskor', 'it': 'Ferma all\'ingresso', 'ja': '参加時に停止', 'ko': '접속 시 정지', 'lt': 'Sustabdyti prisijungus',
		'nl': 'Stoppen bij deelnemen', 'no': 'Stopp ved tilkobling', 'pl': 'Zatrzymaj przy dołączaniu', 'pt-br': 'Parar ao entrar',
		'pt-pt': 'Parar ao entrar', 'ru': 'Стоп при входе', 'sk': 'Zastaviť pri pripojení', 'sv-se': 'Stoppa vid anslutning',
		'th': 'หยุดเมื่อเข้าร่วม', 'tr': 'Katılırken durdur', 'uk': 'Стоп при вході', 'vi': 'Dừng khi tham gia', 'zh-cn': '加入时停止', 'zh-tw': '加入時停止'
	},
	animation: {
		'en': 'Animation', 'bg': 'Анимация', 'cs': 'Animace', 'el': 'Κίνηση', 'es-es': 'Animación', 'et': 'Animatsioon', 'fi': 'Animaatio',
		'he': 'אנימציה', 'hr': 'Animacija', 'hu': 'Animáció', 'it': 'Animazione', 'ja': 'アニメーション', 'ko': '애니메이션', 'lt': 'Animacija', 'nl': 'Animatie',
		'no': 'Animasjon', 'pl': 'Animacja', 'pt-br': 'Animação', 'pt-pt': 'Animação', 'ru': 'Анимация', 'sk': 'Animácia', 'sv-se': 'Animering',
		'th': 'แอนิเมชัน', 'tr': 'Animasyon', 'uk': 'Анімація', 'vi': 'Hoạt ảnh', 'zh-cn': '动画', 'zh-tw': '動畫'
	},
	an_none: {
		'en': 'None', 'bg': 'Без', 'cs': 'Žádná', 'da': 'Ingen', 'de': 'Keine', 'el': 'Καμία', 'es-es': 'No', 'et': 'Puudub', 'fi': 'Ei',
		'fr': 'Aucune', 'he': 'ללא', 'hr': 'Bez', 'hu': 'Nincs', 'it': 'No', 'ja': 'なし', 'ko': '없음', 'lt': 'Nėra', 'nl': 'Geen', 'no': 'Ingen',
		'pl': 'Brak', 'pt-br': 'Não', 'pt-pt': 'Não', 'ru': 'Нет', 'sk': 'Žiadna', 'sv-se': 'Ingen', 'th': 'ไม่มี', 'tr': 'Yok', 'uk': 'Немає',
		'vi': 'Không', 'zh-cn': '无', 'zh-tw': '無'
	},
	an_zoom: {
		'en': 'Zoom', 'bg': 'Зум', 'cs': 'Přiblížení', 'da': 'Zoom', 'de': 'Zoom', 'el': 'Ζουμ', 'en-pt': 'Spyglass', 'es-es': 'Zoom', 'et': 'Suum',
		'fi': 'Zoomaus', 'fr': 'Zoom', 'he': 'זום', 'hr': 'Zumiranje', 'hu': 'Nagyítás', 'it': 'Zoom', 'ja': 'ズーム', 'ko': '줌', 'lt': 'Priartinti',
		'nl': 'Zoom', 'no': 'Zoom', 'pl': 'Zbliżenie', 'pt-br': 'Zoom', 'pt-pt': 'Zoom', 'ru': 'Зум', 'sk': 'Priblíženie', 'sv-se': 'Zoom',
		'th': 'ซูม', 'tr': 'Yaklaşma', 'uk': 'Зум', 'vi': 'Thu phóng', 'zh-cn': '缩放', 'zh-tw': '縮放'
	},
	an_pan: {
		'en': 'Pan', 'bg': 'Изместване', 'cs': 'Posun', 'da': 'Panorering', 'de': 'Schwenk', 'el': 'Μετατόπιση', 'en-pt': "Sweepin'",
		'es-es': 'Desplazar', 'et': 'Nihe', 'fi': 'Panorointi', 'fr': 'Balayage', 'he': 'הזזה', 'hr': 'Pomicanje', 'hu': 'Pásztázás',
		'it': 'Panoramica', 'ja': 'パン', 'ko': '팬', 'lt': 'Slinkti', 'nl': 'Pannen', 'no': 'Panorering', 'pl': 'Przesuw', 'pt-br': 'Deslizar',
		'pt-pt': 'Deslizar', 'ru': 'Сдвиг', 'sk': 'Posun', 'sv-se': 'Panorera', 'th': 'แพน', 'tr': 'Kayma', 'uk': 'Зсув', 'vi': 'Lia', 'zh-cn': '平移',
		'zh-tw': '平移'
	},
	an_float: {
		'en': 'Float', 'bg': 'Плаване', 'cs': 'Vznos', 'da': 'Svæv', 'de': 'Schweben', 'el': 'Αιώρηση', 'en-pt': "Driftin'", 'es-es': 'Flotar',
		'et': 'Hõljuv', 'fi': 'Leijunta', 'fr': 'Flottant', 'he': 'ריחוף', 'hr': 'Lebdenje', 'hu': 'Lebegés', 'it': 'Fluttua', 'ja': '浮遊', 'ko': '부유',
		'lt': 'Pleventi', 'nl': 'Zwevend', 'no': 'Svev', 'pl': 'Dryf', 'pt-br': 'Flutuar', 'pt-pt': 'Flutuar', 'ru': 'Парение', 'sk': 'Vznos',
		'sv-se': 'Sväva', 'th': 'ลอย', 'tr': 'Süzülme', 'uk': 'Ширяння', 'vi': 'Lơ lửng', 'zh-cn': '漂浮', 'zh-tw': '漂浮'
	},
	swap_interval: {
		'en': 'Swap interval', 'bg': 'Интервал на смяна', 'cs': 'Interval střídání', 'da': 'Skifteinterval', 'de': 'Wechselintervall',
		'el': 'Διάστημα εναλλαγής', 'es-es': 'Intervalo de cambio', 'et': 'Vahetusintervall', 'fi': 'Vaihtoväli', 'fr': 'Intervalle',
		'he': 'מרווח החלפה', 'hr': 'Interval izmjene', 'hu': 'Váltási időköz', 'it': 'Intervallo cambio', 'ja': '切替間隔', 'ko': '전환 간격',
		'lt': 'Keitimo intervalas', 'nl': 'Wisselinterval', 'no': 'Bytteintervall', 'pl': 'Interwał zmiany', 'pt-br': 'Intervalo de troca',
		'pt-pt': 'Intervalo de troca', 'ru': 'Интервал смены', 'sk': 'Interval striedania', 'sv-se': 'Bytesintervall', 'th': 'ช่วงสลับภาพ',
		'tr': 'Değişim aralığı', 'uk': 'Інтервал зміни', 'vi': 'Chu kỳ đổi', 'zh-cn': '切换间隔', 'zh-tw': '切換間隔'
	},
	blur: {
		'en': 'Blur', 'bg': 'Замъгляване', 'cs': 'Rozostření', 'da': 'Sløring', 'de': 'Weichzeichner', 'el': 'Θόλωμα', 'en-pt': 'Fog o\' war',
		'es-es': 'Desenfoque', 'et': 'Hägustus', 'fi': 'Sumennus', 'fr': 'Flou', 'he': 'טשטוש', 'hr': 'Zamućenje', 'hu': 'Elmosás', 'it': 'Sfocatura',
		'ja': 'ぼかし', 'ko': '흐림', 'lt': 'Suliejimas', 'nl': 'Vervaging', 'no': 'Uskarphet', 'pl': 'Rozmycie', 'pt-br': 'Desfoque', 'pt-pt': 'Desfoque',
		'ru': 'Размытие', 'sk': 'Rozostrenie', 'sv-se': 'Oskärpa', 'th': 'เบลอ', 'tr': 'Bulanıklık', 'uk': 'Розмиття', 'vi': 'Làm mờ', 'zh-cn': '模糊',
		'zh-tw': '模糊'
	},
	fx_default: {
		'en': 'Animation and blur don\'t work on the game\'s own moving background. Pick an image to use them.',
		'bg': 'Анимацията и замъгляването не работят върху собствения движещ се фон на играта. Изберете изображение, за да ги използвате.',
		'cs': 'Animace a rozostření nefungují na vlastním pohyblivém pozadí hry. Pro jejich použití vyberte obrázek.',
		'da': 'Animation og sløring virker ikke på spillets egen bevægelige baggrund. Vælg et billede for at bruge dem.',
		'de': 'Animation und Weichzeichner funktionieren nicht mit dem bewegten Hintergrund des Spiels. Ein Bild wählen, um sie zu nutzen.',
		'el': 'Η κίνηση και το θόλωμα δεν λειτουργούν στο κινούμενο φόντο του ίδιου του παιχνιδιού. Επιλέξτε μια εικόνα για να τα χρησιμοποιήσετε.',
		'en-pt': "The fog an' sway don't take to the game's own driftin' backdrop. Pick a picture to use 'em.",
		'es-es': 'La animación y el desenfoque no funcionan con el fondo animado propio del juego. Elige una imagen para usarlos.',
		'et': 'Animatsioon ja hägustus ei tööta mängu enda liikuval taustal. Nende kasutamiseks vali pilt.',
		'fi': 'Animaatio ja sumennus eivät toimi pelin omassa liikkuvassa taustassa. Valitse kuva käyttääksesi niitä.',
		'fr': "L'animation et le flou ne fonctionnent pas sur le fond animé du jeu. Choisissez une image pour les utiliser.",
		'he': 'האנימציה והטשטוש לא פועלים על הרקע הנע של המשחק עצמו. בחר תמונה כדי להשתמש בהם.',
		'hr': 'Animacija i zamućenje ne rade na vlastitoj pokretnoj pozadini igre. Odaberi sliku da ih koristiš.',
		'hu': 'Az animáció és az elmosás nem működik a játék saját mozgó hátterén. Válassz egy képet a használatukhoz.',
		'it': "L'animazione e la sfocatura non funzionano sullo sfondo animato del gioco. Scegli un'immagine per usarle.",
		'ja': 'アニメーションとぼかしはゲーム標準の動く背景には効きません。使うには画像を選んでください。', 'ko': '애니메이션과 흐림은 게임 자체의 움직이는 배경에는 작동하지 않습니다. 사용하려면 이미지를 선택하세요.',
		'lt': 'Animacija ir suliejimas neveikia su paties žaidimo judančiu fonu. Norėdami juos naudoti, pasirinkite paveikslėlį.',
		'nl': 'Animatie en vervaging werken niet op de eigen bewegende achtergrond van het spel. Kies een afbeelding om ze te gebruiken.',
		'no': 'Animasjon og uskarphet virker ikke på spillets egen bevegelige bakgrunn. Velg et bilde for å bruke dem.',
		'pl': 'Animacja i rozmycie nie działają na własnym ruchomym tle gry. Wybierz obraz, aby ich użyć.',
		'pt-br': 'A animação e o desfoque não funcionam no fundo animado do próprio jogo. Escolha uma imagem para usá-los.',
		'pt-pt': 'A animação e o desfoque não funcionam no fundo animado do próprio jogo. Escolhe uma imagem para os usar.',
		'ru': 'Анимация и размытие не работают на собственном движущемся фоне игры. Выберите изображение, чтобы их использовать.',
		'sk': 'Animácia a rozostrenie nefungujú na vlastnom pohyblivom pozadí hry. Ak ich chcete použiť, vyberte obrázok.',
		'sv-se': 'Animering och oskärpa fungerar inte på spelets egen rörliga bakgrund. Välj en bild för att använda dem.',
		'th': 'แอนิเมชันและเบลอใช้ไม่ได้กับพื้นหลังเคลื่อนไหวของเกมเอง เลือกรูปภาพเพื่อใช้งาน',
		'tr': 'Animasyon ve bulanıklık oyunun kendi hareketli arka planında çalışmaz. Kullanmak için bir görsel seç.',
		'uk': 'Анімація та розмиття не працюють на власному рухомому тлі гри. Виберіть зображення, щоб їх використати.',
		'vi': 'Hoạt ảnh và làm mờ không hoạt động trên nền động của chính trò chơi. Hãy chọn một hình ảnh để dùng chúng.',
		'zh-cn': '动画和模糊对游戏自带的动态背景无效。要使用它们，请选择一张图片。', 'zh-tw': '動畫和模糊對遊戲內建的動態背景無效。要使用它們，請選擇一張圖片。'
	},
	strength: {
		'en': 'Strength', 'bg': 'Сила', 'cs': 'Síla', 'da': 'Styrke', 'de': 'Stärke', 'el': 'Ένταση', 'en-pt': 'Strength', 'es-es': 'Intensidad',
		'et': 'Tugevus', 'fi': 'Voimakkuus', 'fr': 'Intensité', 'he': 'עוצמה', 'hr': 'Jačina', 'hu': 'Erősség', 'it': 'Intensità', 'ja': '強さ',
		'ko': '강도', 'lt': 'Stiprumas', 'nl': 'Sterkte', 'no': 'Styrke', 'pl': 'Siła', 'pt-br': 'Intensidade', 'pt-pt': 'Intensidade', 'ru': 'Сила',
		'sk': 'Sila', 'sv-se': 'Styrka', 'th': 'ความเข้ม', 'tr': 'Şiddet', 'uk': 'Сила', 'vi': 'Cường độ', 'zh-cn': '强度', 'zh-tw': '強度'
	},
	bg_hint: {
		'en': 'Enable as many backgrounds as you like, or leave them all off to use the game\'s own.',
		'bg': 'Включи колкото искаш фонове или остави всички изключени, за да използваш тези на играта.',
		'cs': 'Zapni libovolný počet pozadí, nebo nech všechna vypnutá a použij vlastní pozadí hry.',
		'da': 'Aktivér så mange baggrunde du vil, eller lad dem alle være slået fra for at bruge spillets egne.',
		'de': 'Aktiviere beliebig viele Hintergründe oder lass alle aus, um die Hintergründe des Spiels zu nutzen.',
		'el': 'Ενεργοποίησε όσα φόντα θες ή άφησέ τα όλα κλειστά για να χρησιμοποιηθούν τα φόντα του παιχνιδιού.',
		'en-pt': 'Hoist as many backdrops as ye like, or leave \'em all down to use the game\'s own.',
		'es-es': 'Activa los fondos que quieras o déjalos todos desactivados para usar los del juego.',
		'et': 'Luba nii palju taustu kui soovid või jäta kõik välja, et kasutada mängu enda taustu.',
		'fi': 'Ota käyttöön niin monta taustaa kuin haluat tai jätä kaikki pois, niin peli käyttää omiaan.',
		'fr': 'Activez autant de fonds que vous voulez, ou laissez-les tous désactivés pour utiliser ceux du jeu.',
		'he': 'הפעל כמה רקעים שתרצה, או השאר את כולם כבויים כדי להשתמש ברקעים של המשחק.',
		'hr': 'Uključi koliko god pozadina želiš ili ih ostavi sve isključene za pozadine same igre.',
		'hu': 'Kapcsolj be annyi hátteret, amennyit szeretnél, vagy hagyd mindet kikapcsolva a játék saját háttereihez.',
		'it': 'Attiva quanti sfondi vuoi, oppure lasciali tutti spenti per usare quelli del gioco.', 'ja': '背景はいくつでも有効化でき、すべてオフにするとゲーム標準の背景になります。',
		'ko': '배경을 원하는 만큼 켤 수 있고, 모두 끄면 게임 기본 배경이 사용됩니다.', 'lt': 'Įjunk kiek nori fonų arba palik visus išjungtus ir naudok žaidimo fonus.',
		'nl': 'Schakel zoveel achtergronden in als je wilt, of laat ze allemaal uit om die van het spel te gebruiken.',
		'no': 'Aktiver så mange bakgrunner du vil, eller la alle være av for å bruke spillets egne.',
		'pl': 'Włącz dowolną liczbę teł albo zostaw wszystkie wyłączone, aby używać teł samej gry.',
		'pt-br': 'Ative quantos fundos quiser ou deixe todos desativados para usar os do próprio jogo.',
		'pt-pt': 'Ativa os fundos que quiseres ou deixa-os todos desativados para usar os do próprio jogo.',
		'ru': 'Включай сколько угодно фонов или оставь все выключенными, чтобы использовать фоны самой игры.',
		'sk': 'Zapni ľubovoľný počet pozadí alebo nechaj všetky vypnuté a použi vlastné pozadia hry.',
		'sv-se': 'Aktivera hur många bakgrunder du vill, eller låt alla vara av för att använda spelets egna.',
		'th': 'เปิดใช้พื้นหลังได้ตามต้องการ หรือปิดทั้งหมดเพื่อใช้พื้นหลังของเกม',
		'tr': 'İstediğin kadar arka plan seçebilir ya da hiçbirini seçmeyip oyunun kendi arka planlarını kullanabilirsin.',
		'uk': 'Вмикай скільки завгодно фонів або залиш усі вимкненими, щоб використовувати фони самої гри.',
		'vi': 'Bật bao nhiêu nền tùy ý, hoặc tắt hết để dùng nền mặc định của game.', 'zh-cn': '可启用任意数量的背景，全部关闭则使用游戏自带背景。',
		'zh-tw': '可啟用任意數量的背景，全部關閉則使用遊戲內建背景。'
	},
	default_3d: {
		'en': 'Default', 'bg': 'Стандартен', 'cs': 'Výchozí', 'da': 'Standard', 'de': 'Standard', 'el': 'Προεπιλογή', 'es-es': 'Por defecto',
		'et': 'Vaikimisi', 'fi': 'Oletus', 'fr': 'Par défaut', 'he': 'ברירת מחדל', 'hr': 'Zadano', 'hu': 'Alap', 'it': 'Predefinito', 'ja': 'デフォルト',
		'ko': '기본', 'lt': 'Numatytasis', 'nl': 'Standaard', 'no': 'Standard', 'pl': 'Domyślne', 'pt-br': 'Padrão', 'pt-pt': 'Padrão',
		'ru': 'По умолчанию', 'sk': 'Predvolené', 'sv-se': 'Standard', 'th': 'ค่าเริ่มต้น', 'tr': 'Varsayılan', 'uk': 'Типовий', 'vi': 'Mặc định',
		'zh-cn': '默认', 'zh-tw': '預設'
	},
	bg_original: {
		'en': 'Original', 'bg': 'Оригинал', 'cs': 'Původní', 'da': 'Original', 'de': 'Original', 'el': 'Αρχικό', 'es-es': 'Original',
		'et': 'Originaal', 'fi': 'Alkuperäinen', 'fr': 'Original', 'he': 'מקורי', 'hr': 'Izvorno', 'hu': 'Eredeti', 'it': 'Originale', 'ja': 'オリジナル',
		'ko': '오리지널', 'lt': 'Originalus', 'nl': 'Origineel', 'no': 'Original', 'pl': 'Oryginalne', 'pt-br': 'Original', 'pt-pt': 'Original',
		'ru': 'Оригинал', 'sk': 'Pôvodné', 'sv-se': 'Original', 'th': 'ต้นฉบับ', 'tr': 'Orijinal', 'uk': 'Оригінал', 'vi': 'Nguyên bản',
		'zh-cn': '原版', 'zh-tw': '原版'
	},
	custom: {
		'en': 'Custom', 'bg': 'Свои', 'cs': 'Vlastní', 'da': 'Egne', 'de': 'Eigene', 'el': 'Δικά σου', 'es-es': 'Personalizados', 'et': 'Oma',
		'fi': 'Omat', 'fr': 'Personnalisés', 'he': 'מותאמים', 'hr': 'Vlastite', 'hu': 'Egyéni', 'it': 'Personalizzati', 'ja': 'カスタム', 'ko': '커스텀',
		'lt': 'Savi', 'nl': 'Eigen', 'no': 'Egne', 'pl': 'Własne', 'pt-br': 'Personalizados', 'pt-pt': 'Personalizados', 'ru': 'Свои',
		'sk': 'Vlastné', 'sv-se': 'Egna', 'th': 'กำหนดเอง', 'tr': 'Özel', 'uk': 'Власні', 'vi': 'Tùy chỉnh', 'zh-cn': '自定义', 'zh-tw': '自訂'
	},
	add_images: {
		'en': 'Add more images to', 'bg': 'Добави още изображения в', 'cs': 'Přidej další obrázky do', 'da': 'Tilføj flere billeder i',
		'de': 'Mehr Bilder ablegen in', 'el': 'Πρόσθεσε εικόνες στο', 'en-pt': 'Stash more picture-maps in', 'es-es': 'Añade más imágenes en',
		'et': 'Lisa pilte kausta', 'fi': 'Lisää kuvia kansioon', 'fr': 'Ajoutez des images dans', 'he': 'הוסף עוד תמונות אל',
		'hr': 'Dodaj još slika u', 'hu': 'További képek ide:', 'it': 'Aggiungi altre immagini in', 'ja': '画像を追加:', 'ko': '이미지 추가:',
		'lt': 'Pridėk paveikslėlių į', 'nl': 'Voeg meer afbeeldingen toe in', 'no': 'Legg til flere bilder i', 'pl': 'Dodaj więcej obrazów do',
		'pt-br': 'Adicione mais imagens em', 'pt-pt': 'Adiciona mais imagens em', 'ru': 'Добавь изображения в', 'sk': 'Pridaj ďalšie obrázky do',
		'sv-se': 'Lägg till fler bilder i', 'th': 'เพิ่มรูปภาพลงใน', 'tr': 'Şu klasöre resim ekle:', 'uk': 'Додай зображення до',
		'vi': 'Thêm ảnh vào', 'zh-cn': '添加更多图片到', 'zh-tw': '加入更多圖片到'
	},
	drop_images: {
		'en': 'Drop images into', 'bg': 'Постави изображения в', 'cs': 'Vlož obrázky do', 'da': 'Læg billeder i', 'de': 'Bilder ablegen in',
		'el': 'Βάλε εικόνες στο', 'en-pt': 'Drop yer picture-maps in', 'es-es': 'Suelta imágenes en', 'et': 'Aseta pildid kausta',
		'fi': 'Pudota kuvat kansioon', 'fr': 'Déposez des images dans', 'he': 'הכנס תמונות אל', 'hr': 'Ubaci slike u', 'hu': 'Képek ide:',
		'it': 'Trascina immagini in', 'ja': '画像をここへ:', 'ko': '이미지 넣기:', 'lt': 'Įkelk paveikslėlius į', 'nl': 'Zet afbeeldingen in',
		'no': 'Legg bilder i', 'pl': 'Umieść obrazy w', 'pt-br': 'Coloque imagens em', 'pt-pt': 'Coloca imagens em', 'ru': 'Закинь изображения в',
		'sk': 'Vlož obrázky do', 'sv-se': 'Lägg bilder i', 'th': 'วางรูปภาพใน', 'tr': 'Resimleri şuraya bırak:', 'uk': 'Поклади зображення до',
		'vi': 'Đặt ảnh vào', 'zh-cn': '将图片放入', 'zh-tw': '將圖片放入'
	},
	bg_res: {
		'en': 'Best at 16:9, 1920×1080 or larger', 'bg': 'Най-добре 16:9, 1920×1080 или повече', 'cs': 'Nejlépe 16:9, 1920×1080 nebo větší',
		'da': 'Bedst i 16:9, 1920×1080 eller større', 'de': 'Am besten 16:9, 1920×1080 oder größer', 'el': 'Ιδανικά 16:9, 1920×1080 ή μεγαλύτερη',
		'en-pt': 'Best at 16:9, 1920×1080 or bigger', 'es-es': 'Mejor en 16:9, 1920×1080 o más', 'et': 'Parim 16:9, 1920×1080 või suurem',
		'fi': 'Parhaiten 16:9, 1920×1080 tai suurempi', 'fr': 'Idéalement 16:9, 1920×1080 ou plus', 'he': 'מומלץ 16:9, 1920×1080 ומעלה',
		'hr': 'Najbolje 16:9, 1920×1080 ili veće', 'hu': 'Legjobb 16:9, 1920×1080 vagy nagyobb', 'it': 'Ideale 16:9, 1920×1080 o superiore',
		'ja': '16:9、1920×1080 以上がおすすめ', 'ko': '16:9, 1920×1080 이상 권장', 'lt': 'Geriausia 16:9, 1920×1080 ar didesnė',
		'nl': 'Het best 16:9, 1920×1080 of groter', 'no': 'Best i 16:9, 1920×1080 eller større', 'pl': 'Najlepiej 16:9, 1920×1080 lub więcej',
		'pt-br': 'Ideal: 16:9, 1920×1080 ou maior', 'pt-pt': 'Ideal: 16:9, 1920×1080 ou superior', 'ru': 'Лучше 16:9, 1920×1080 или больше',
		'sk': 'Najlepšie 16:9, 1920×1080 alebo väčšie', 'sv-se': 'Bäst i 16:9, 1920×1080 eller större', 'th': 'ดีที่สุดที่ 16:9, 1920×1080 ขึ้นไป',
		'tr': 'En iyisi 16:9, 1920×1080 veya üstü', 'uk': 'Найкраще 16:9, 1920×1080 або більше', 'vi': 'Đẹp nhất ở 16:9, 1920×1080 trở lên',
		'zh-cn': '最佳：16:9，1920×1080 或更高', 'zh-tw': '最佳：16:9，1920×1080 或更高'
	},
	bg_video: {
		'en': 'Videos use more CPU. Animation, blur and the live background are off while a video is selected.',
		'bg': 'Видеата натоварват процесора повече. Докато е избрано видео, анимацията, размазването и живият фон са изключени.',
		'cs': 'Videa víc zatěžují procesor. Když je vybrané video, animace, rozmazání a živé pozadí jsou vypnuté.',
		'da': 'Videoer bruger mere CPU. Mens en video er valgt, er animation, sløring og levende baggrund slået fra.',
		'de': 'Videos brauchen mehr CPU. Solange ein Video ausgewählt ist, sind Animation, Unschärfe und Live-Hintergrund aus.',
		'el': 'Τα βίντεο επιβαρύνουν περισσότερο τον επεξεργαστή. Όσο είναι επιλεγμένο βίντεο, η κίνηση, το θόλωμα και το ζωντανό φόντο είναι απενεργοποιημένα.', 'en-pt': 'Movin’ pictures work the ship harder. Sway, blur an’ the live backdrop be off while one be chosen.', 'es-es': 'Los vídeos usan más CPU. Con un vídeo seleccionado, la animación, el desenfoque y el fondo en vivo están desactivados.', 'et': 'Videod koormavad protsessorit rohkem. Kui video on valitud, on animatsioon, hägustus ja elav taust välja lülitatud.', 'fi': 'Videot kuormittavat suoritinta enemmän. Kun video on valittuna, animaatio, sumennus ja elävä tausta ovat pois päältä.', 'fr': "Les vidéos sollicitent davantage le processeur. Quand une vidéo est sélectionnée, l'animation, le flou et le fond animé sont désactivés.", 'he': 'סרטונים מעמיסים יותר על המעבד. כשנבחר סרטון, אנימציה, טשטוש ורקע חי כבויים.', 'hr': 'Videozapisi više opterećuju procesor. Dok je odabran videozapis, animacija, zamućenje i živa pozadina su isključeni.', 'hu': 'A videók jobban terhelik a processzort. Amíg videó van kiválasztva, az animáció, az elmosás és az élő háttér ki van kapcsolva.', 'it': 'I video usano più CPU. Con un video selezionato, animazione, sfocatura e sfondo dal vivo sono disattivati.', 'ja': '動画はCPU負荷が高くなります。動画を選択している間、アニメーション、ぼかし、ライブ背景はオフになります。', 'ko': '동영상은 CPU를 더 많이 사용합니다. 동영상을 선택한 동안 애니메이션, 흐림, 라이브 배경은 꺼집니다.', 'lt': 'Vaizdo įrašai labiau apkrauna procesorių. Kol pasirinktas vaizdo įrašas, animacija, suliejimas ir gyvas fonas išjungti.', 'nl': "Video's gebruiken meer CPU. Zolang een video is gekozen, staan animatie, vervaging en de live-achtergrond uit.", 'no': 'Videoer bruker mer CPU. Mens en video er valgt, er animasjon, uskarphet og levende bakgrunn slått av.', 'pl': 'Filmy bardziej obciążają procesor. Gdy wybrany jest film, animacja, rozmycie i tło na żywo są wyłączone.', 'pt-br': 'Vídeos usam mais CPU. Com um vídeo selecionado, animação, desfoque e fundo ao vivo ficam desativados.', 'pt-pt': 'Os vídeos usam mais CPU. Com um vídeo selecionado, a animação, o desfoque e o fundo ao vivo ficam desligados.', 'ru': 'Видео сильнее нагружает процессор. Пока выбрано видео, анимация, размытие и живой фон отключены.', 'sk': 'Videá viac zaťažujú procesor. Keď je vybrané video, animácia, rozmazanie a živé pozadie sú vypnuté.', 'sv-se': 'Videor använder mer CPU. När en video är vald är animering, oskärpa och levande bakgrund avstängda.', 'th': 'วิดีโอใช้ CPU มากกว่า ขณะเลือกวิดีโอ แอนิเมชัน เบลอ และพื้นหลังสดจะปิดอยู่', 'tr': 'Videolar daha fazla işlemci kullanır. Video seçiliyken animasyon, bulanıklık ve canlı arka plan kapalıdır.', 'uk': 'Відео сильніше навантажує процесор. Поки вибрано відео, анімація, розмиття й живий фон вимкнені.', 'vi': 'Video tốn CPU hơn. Khi đang chọn video, hiệu ứng chuyển động, làm mờ và nền động sẽ tắt.', 'zh-cn': '视频会占用更多 CPU。选择视频时，动画、模糊和动态背景会关闭。', 'zh-tw': '影片會占用更多 CPU。選擇影片時，動畫、模糊和動態背景會關閉。'
	},
	menu_layout: {
		'en': 'Menu layout', 'bg': 'Подредба на менюто', 'cs': 'Rozložení menu', 'da': 'Menulayout', 'de': 'Menü-Layout', 'el': 'Διάταξη μενού',
		'es-es': 'Diseño del menú', 'et': 'Menüü paigutus', 'fi': 'Valikon asettelu', 'fr': 'Disposition du menu', 'he': 'פריסת תפריט',
		'hr': 'Raspored izbornika', 'hu': 'Menü elrendezés', 'it': 'Layout menu', 'ja': 'メニュー配置', 'ko': '메뉴 레이아웃', 'lt': 'Meniu išdėstymas',
		'nl': 'Menu-indeling', 'no': 'Menyoppsett', 'pl': 'Układ menu', 'pt-br': 'Layout do menu', 'pt-pt': 'Layout do menu', 'ru': 'Макет меню',
		'sk': 'Rozloženie menu', 'sv-se': 'Menylayout', 'th': 'เลย์เอาต์เมนู', 'tr': 'Menü düzeni', 'uk': 'Макет меню', 'vi': 'Bố cục menu',
		'zh-cn': '菜单布局', 'zh-tw': '選單版面'
	},
	cap_display: {
		'en': 'Display', 'bg': 'Екран', 'cs': 'Zobrazení', 'da': 'Visning', 'de': 'Anzeige', 'el': 'Οθόνη', 'es-es': 'Pantalla', 'et': 'Kuva',
		'fi': 'Näyttö', 'fr': 'Affichage', 'he': 'תצוגה', 'hr': 'Prikaz', 'hu': 'Megjelenítés', 'it': 'Schermo', 'ja': '表示', 'ko': '화면',
		'lt': 'Ekranas', 'nl': 'Weergave', 'no': 'Visning', 'pl': 'Wyświetlanie', 'pt-br': 'Exibição', 'pt-pt': 'Ecrã', 'ru': 'Экран',
		'sk': 'Zobrazenie', 'sv-se': 'Visning', 'th': 'การแสดงผล', 'tr': 'Ekran', 'uk': 'Екран', 'vi': 'Hiển thị', 'zh-cn': '显示', 'zh-tw': '顯示'
	},
	cap_colors: {
		'en': 'Colors', 'bg': 'Цветове', 'cs': 'Barvy', 'da': 'Farver', 'de': 'Farben', 'el': 'Χρώματα', 'es-es': 'Colores', 'et': 'Värvid',
		'fi': 'Värit', 'fr': 'Couleurs', 'he': 'צבעים', 'hr': 'Boje', 'hu': 'Színek', 'it': 'Colori', 'ja': 'カラー', 'ko': '색상', 'lt': 'Spalvos',
		'nl': 'Kleuren', 'no': 'Farger', 'pl': 'Kolory', 'pt-br': 'Cores', 'pt-pt': 'Cores', 'ru': 'Цвета', 'sk': 'Farby', 'sv-se': 'Färger',
		'th': 'สี', 'tr': 'Renkler', 'uk': 'Кольори', 'vi': 'Màu sắc', 'zh-cn': '颜色', 'zh-tw': '顏色'
	},
	cap_text: {
		'en': 'Text', 'bg': 'Текст', 'cs': 'Text', 'da': 'Tekst', 'de': 'Text', 'el': 'Κείμενο', 'es-es': 'Texto', 'et': 'Tekst', 'fi': 'Teksti',
		'fr': 'Texte', 'he': 'טקסט', 'hr': 'Tekst', 'hu': 'Szöveg', 'it': 'Testo', 'ja': 'テキスト', 'ko': '텍스트', 'lt': 'Tekstas', 'nl': 'Tekst',
		'no': 'Tekst', 'pl': 'Tekst', 'pt-br': 'Texto', 'pt-pt': 'Texto', 'ru': 'Текст', 'sk': 'Text', 'sv-se': 'Text', 'th': 'ข้อความ',
		'tr': 'Metin', 'uk': 'Текст', 'vi': 'Văn bản', 'zh-cn': '文字', 'zh-tw': '文字'
	},
	cap_effects: {
		'en': 'Effects', 'bg': 'Ефекти', 'cs': 'Efekty', 'da': 'Effekter', 'de': 'Effekte', 'el': 'Εφέ', 'es-es': 'Efectos', 'et': 'Efektid',
		'fi': 'Tehosteet', 'fr': 'Effets', 'he': 'אפקטים', 'hr': 'Efekti', 'hu': 'Effektek', 'it': 'Effetti', 'ja': 'エフェクト', 'ko': '효과',
		'lt': 'Efektai', 'nl': 'Effecten', 'no': 'Effekter', 'pl': 'Efekty', 'pt-br': 'Efeitos', 'pt-pt': 'Efeitos', 'ru': 'Эффекты', 'sk': 'Efekty',
		'sv-se': 'Effekter', 'th': 'เอฟเฟกต์', 'tr': 'Efektler', 'uk': 'Ефекти', 'vi': 'Hiệu ứng', 'zh-cn': '效果', 'zh-tw': '效果'
	},
	cap_slideshow: {
		'en': 'Slideshow', 'bg': 'Слайдшоу', 'cs': 'Prezentace', 'da': 'Diasshow', 'de': 'Diashow', 'el': 'Προβολή', 'es-es': 'Presentación',
		'et': 'Slaidiseanss', 'fi': 'Diaesitys', 'fr': 'Diaporama', 'he': 'מצגת', 'hr': 'Dijaprojekcija', 'hu': 'Diavetítés', 'it': 'Presentazione',
		'ja': 'スライドショー', 'ko': '슬라이드쇼', 'lt': 'Skaidrės', 'nl': 'Diavoorstelling', 'no': 'Lysbildeserie', 'pl': 'Pokaz slajdów',
		'pt-br': 'Apresentação', 'pt-pt': 'Apresentação', 'ru': 'Слайд-шоу', 'sk': 'Prezentácia', 'sv-se': 'Bildspel', 'th': 'สไลด์โชว์',
		'tr': 'Slayt gösterisi', 'uk': 'Слайдшоу', 'vi': 'Trình chiếu', 'zh-cn': '幻灯片', 'zh-tw': '投影片'
	},
	slideshow_hint: {
		'en': 'When more than one image is selected, the background switches to the next one after each interval. Crossfade makes the switch smooth.',
		'bg': 'Когато са избрани няколко изображения, фонът преминава към следващото след всеки интервал. Кросфейдът прави смяната плавна.',
		'cs': 'Když je vybráno více obrázků, pozadí se po každém intervalu přepne na další. Prolínání změnu zjemní.',
		'da': 'Når der er valgt mere end ét billede, skifter baggrunden til det næste efter hvert interval. Overtoning gør skiftet blødt.',
		'de': 'Sind mehrere Bilder ausgewählt, wechselt der Hintergrund nach jedem Intervall zum nächsten. Die Überblendung macht den Wechsel weich.',
		'el': 'Όταν έχουν επιλεγεί περισσότερες από μία εικόνες, το φόντο αλλάζει στην επόμενη μετά από κάθε διάστημα. Η μετάβαση κάνει την αλλαγή ομαλή.', 'es-es': 'Si hay más de una imagen seleccionada, el fondo pasa a la siguiente tras cada intervalo. El fundido cruzado suaviza el cambio.', 'et': 'Kui valitud on mitu pilti, vahetub taust iga intervalli järel järgmise vastu. Üleminek muudab vahetuse sujuvaks.', 'fi': 'Kun valittuna on useampi kuva, tausta vaihtuu seuraavaan jokaisen välin jälkeen. Ristihäivytys pehmentää vaihdon.', 'fr': 'Si plusieurs images sont sélectionnées, le fond passe à la suivante à chaque intervalle. Le fondu enchaîné adoucit la transition.', 'he': 'כשנבחרה יותר מתמונה אחת, הרקע עובר לתמונה הבאה אחרי כל מרווח. קרוספייד מרכך את המעבר.', 'hr': 'Kad je odabrano više slika, pozadina nakon svakog intervala prelazi na sljedeću. Prijelaz čini izmjenu glatkom.', 'hu': 'Ha több kép van kiválasztva, a háttér minden időköz után a következőre vált. Az áttűnés lággyá teszi a váltást.', 'it': 'Con più immagini selezionate, lo sfondo passa alla successiva a ogni intervallo. La dissolvenza rende il cambio graduale.', 'ja': '複数の画像を選択すると、切替間隔ごとに背景が次の画像に切り替わります。クロスフェードで切り替えがなめらかになります。', 'ko': '이미지를 두 개 이상 선택하면 전환 간격마다 배경이 다음 이미지로 바뀝니다. 크로스페이드는 전환을 부드럽게 만듭니다.', 'lt': 'Kai pasirinktas daugiau nei vienas paveikslėlis, fonas po kiekvieno intervalo pasikeičia į kitą. Perėjimas padaro keitimą sklandų.', 'nl': 'Met meer dan één afbeelding geselecteerd wisselt de achtergrond na elk interval naar de volgende. Overvloeien maakt de wissel vloeiend.', 'no': 'Når mer enn ett bilde er valgt, bytter bakgrunnen til det neste etter hvert intervall. Overtoning gjør byttet mykt.', 'pl': 'Gdy wybrano więcej niż jeden obraz, tło po każdym interwale zmienia się na następne. Płynne przejście łagodzi zmianę.', 'pt-br': 'Com mais de uma imagem selecionada, o fundo passa para a próxima a cada intervalo. A transição suave faz a troca sem cortes.', 'pt-pt': 'Com mais de uma imagem selecionada, o fundo passa para a seguinte a cada intervalo. A transição suave faz a troca sem cortes.', 'ru': 'Если выбрано несколько изображений, фон после каждого интервала меняется на следующее. Кроссфейд делает смену плавной.', 'sk': 'Keď je vybraných viac obrázkov, pozadie sa po každom intervale prepne na ďalší. Prelínanie zmenu zjemní.', 'sv-se': 'När fler än en bild är vald byter bakgrunden till nästa efter varje intervall. Övertoning gör bytet mjukt.', 'th': 'เมื่อเลือกรูปภาพมากกว่าหนึ่งรูป พื้นหลังจะเปลี่ยนเป็นรูปถัดไปทุกช่วงเวลาที่ตั้งไว้ ครอสเฟดช่วยให้การเปลี่ยนนุ่มนวล', 'tr': 'Birden fazla görsel seçiliyse arka plan her aralıkta bir sonrakine geçer. Çapraz geçiş bu değişimi yumuşatır.', 'uk': 'Якщо вибрано кілька зображень, фон після кожного інтервалу змінюється на наступне. Кросфейд робить зміну плавною.', 'vi': 'Khi chọn nhiều hơn một hình, hình nền sẽ chuyển sang hình tiếp theo sau mỗi chu kỳ. Chuyển tiếp giúp việc đổi hình mượt hơn.', 'zh-cn': '选择多张图片时，背景会在每个切换间隔后换到下一张。淡入淡出让切换更平滑。', 'zh-tw': '選擇多張圖片時，背景會在每個切換間隔後換到下一張。淡入淡出讓切換更平順。'
	},
	cap_images: {
		'en': 'Images', 'bg': 'Изображения', 'cs': 'Obrázky', 'da': 'Billeder', 'de': 'Bilder', 'el': 'Εικόνες', 'es-es': 'Imágenes', 'et': 'Pildid',
		'fi': 'Kuvat', 'fr': 'Images', 'he': 'תמונות', 'hr': 'Slike', 'hu': 'Képek', 'it': 'Immagini', 'ja': '画像', 'ko': '이미지', 'lt': 'Paveikslėliai',
		'nl': 'Afbeeldingen', 'no': 'Bilder', 'pl': 'Obrazy', 'pt-br': 'Imagens', 'pt-pt': 'Imagens', 'ru': 'Изображения', 'sk': 'Obrázky',
		'sv-se': 'Bilder', 'th': 'รูปภาพ', 'tr': 'Görseller', 'uk': 'Зображення', 'vi': 'Hình ảnh', 'zh-cn': '图片', 'zh-tw': '圖片'
	},
	cap_livebg: {
		'en': 'Live background', 'bg': 'Жив фон', 'cs': 'Živé pozadí', 'da': 'Levende baggrund', 'de': 'Live-Hintergrund', 'el': 'Ζωντανό φόντο',
		'es-es': 'Fondo en vivo', 'et': 'Elav taust', 'fi': 'Elävä tausta', 'fr': 'Arrière-plan animé', 'he': 'רקע חי', 'hr': 'Živa pozadina',
		'hu': 'Élő háttér', 'it': 'Sfondo dal vivo', 'ja': 'ライブ背景', 'ko': '라이브 배경', 'lt': 'Gyvas fonas', 'nl': 'Live-achtergrond',
		'no': 'Levende bakgrunn', 'pl': 'Żywe tło', 'pt-br': 'Fundo ao vivo', 'pt-pt': 'Fundo ao vivo', 'ru': 'Живой фон', 'sk': 'Živé pozadie',
		'sv-se': 'Levande bakgrund', 'th': 'พื้นหลังสด', 'tr': 'Canlı arka plan', 'uk': 'Живий фон', 'vi': 'Nền sống động', 'zh-cn': '实时背景',
		'zh-tw': '即時背景'
	},
	livebg_on: {
		'en': 'Enable live background', 'bg': 'Включи живия фон', 'cs': 'Zapnout živé pozadí', 'da': 'Slå levende baggrund til',
		'de': 'Live-Hintergrund aktivieren', 'el': 'Ενεργοποίηση ζωντανού φόντου', 'es-es': 'Activar fondo en vivo', 'et': 'Luba elav taust',
		'fi': 'Ota elävä tausta käyttöön', 'fr': 'Activer l’arrière-plan animé', 'he': 'הפעל רקע חי', 'hr': 'Uključi živu pozadinu',
		'hu': 'Élő háttér bekapcsolása', 'it': 'Attiva sfondo dal vivo', 'ja': 'ライブ背景を有効化', 'ko': '라이브 배경 사용', 'lt': 'Įjungti gyvą foną',
		'nl': 'Live-achtergrond inschakelen', 'no': 'Slå på levende bakgrunn', 'pl': 'Włącz żywe tło', 'pt-br': 'Ativar fundo ao vivo',
		'pt-pt': 'Ativar fundo ao vivo', 'ru': 'Включить живой фон', 'sk': 'Zapnúť živé pozadie', 'sv-se': 'Aktivera levande bakgrund',
		'th': 'เปิดพื้นหลังสด', 'tr': 'Canlı arka planı aç', 'uk': 'Увімкнути живий фон', 'vi': 'Bật nền sống động', 'zh-cn': '启用实时背景',
		'zh-tw': '啟用即時背景'
	},
	livebg_map: {
		'en': 'Map', 'bg': 'Карта', 'cs': 'Mapa', 'da': 'Bane', 'de': 'Karte', 'el': 'Χάρτης', 'es-es': 'Mapa', 'et': 'Kaart', 'fi': 'Kartta',
		'fr': 'Carte', 'he': 'מפה', 'hr': 'Mapa', 'hu': 'Pálya', 'it': 'Mappa', 'ja': 'マップ', 'ko': '맵', 'lt': 'Žemėlapis', 'nl': 'Map', 'no': 'Kart',
		'pl': 'Mapa', 'pt-br': 'Mapa', 'pt-pt': 'Mapa', 'ru': 'Карта', 'sk': 'Mapa', 'sv-se': 'Karta', 'th': 'แผนที่', 'tr': 'Harita', 'uk': 'Мапа',
		'vi': 'Bản đồ', 'zh-cn': '地图', 'zh-tw': '地圖'
	},
	livebg_random: {
		'en': 'Random', 'bg': 'Случайна', 'cs': 'Náhodná', 'da': 'Tilfældig', 'de': 'Zufällig', 'el': 'Τυχαίος', 'es-es': 'Aleatorio',
		'et': 'Juhuslik', 'fi': 'Satunnainen', 'fr': 'Aléatoire', 'he': 'אקראי', 'hr': 'Nasumično', 'hu': 'Véletlenszerű', 'it': 'Casuale',
		'ja': 'ランダム', 'ko': '무작위', 'lt': 'Atsitiktinis', 'nl': 'Willekeurig', 'no': 'Tilfeldig', 'pl': 'Losowa', 'pt-br': 'Aleatório',
		'pt-pt': 'Aleatório', 'ru': 'Случайная', 'sk': 'Náhodná', 'sv-se': 'Slumpmässig', 'th': 'สุ่ม', 'tr': 'Rastgele', 'uk': 'Випадкова',
		'vi': 'Ngẫu nhiên', 'zh-cn': '随机', 'zh-tw': '隨機'
	},
	livebg_hl2_none: {
		'en': 'Half-Life 2 scenes need Half-Life 2 to be installed.', 'bg': 'Сцените от Half-Life 2 изискват инсталиран Half-Life 2.',
		'cs': 'Scény z Half-Life 2 vyžadují nainstalovaný Half-Life 2.', 'da': 'Half-Life 2-scener kræver, at Half-Life 2 er installeret.',
		'de': 'Half-Life-2-Szenen benötigen ein installiertes Half-Life 2.', 'el': 'Οι σκηνές του Half-Life 2 απαιτούν εγκατεστημένο το Half-Life 2.',
		'es-es': 'Las escenas de Half-Life 2 requieren tener Half-Life 2 instalado.',
		'et': 'Half-Life 2 stseenide jaoks peab Half-Life 2 olema paigaldatud.',
		'fi': 'Half-Life 2 -näkymät vaativat, että Half-Life 2 on asennettu.',
		'fr': 'Les scènes de Half-Life 2 nécessitent que Half-Life 2 soit installé.', 'he': 'סצנות Half-Life 2 דורשות ש-Half-Life 2 יהיה מותקן.',
		'hr': 'Scene iz Half-Life 2 zahtijevaju instaliran Half-Life 2.', 'hu': 'A Half-Life 2 jelenetekhez telepített Half-Life 2 szükséges.',
		'it': 'Le scene di Half-Life 2 richiedono Half-Life 2 installato.', 'ja': 'Half-Life 2 のシーンには Half-Life 2 のインストールが必要です。',
		'ko': 'Half-Life 2 장면을 사용하려면 Half-Life 2가 설치되어 있어야 합니다.', 'lt': 'Half-Life 2 scenoms reikia įdiegto Half-Life 2.',
		'nl': 'Half-Life 2-scènes vereisen dat Half-Life 2 is geïnstalleerd.', 'no': 'Half-Life 2-scener krever at Half-Life 2 er installert.',
		'pl': 'Sceny z Half-Life 2 wymagają zainstalowanego Half-Life 2.', 'pt-br': 'As cenas de Half-Life 2 exigem o Half-Life 2 instalado.',
		'pt-pt': 'As cenas de Half-Life 2 exigem o Half-Life 2 instalado.', 'ru': 'Для сцен Half-Life 2 нужен установленный Half-Life 2.',
		'sk': 'Scény z Half-Life 2 vyžadujú nainštalovaný Half-Life 2.', 'sv-se': 'Half-Life 2-scener kräver att Half-Life 2 är installerat.',
		'th': 'ฉากของ Half-Life 2 ต้องติดตั้ง Half-Life 2 ก่อน', 'tr': 'Half-Life 2 sahneleri için Half-Life 2 yüklü olmalı.',
		'uk': 'Для сцен Half-Life 2 потрібен встановлений Half-Life 2.', 'vi': 'Các cảnh Half-Life 2 cần cài đặt Half-Life 2.',
		'zh-cn': 'Half-Life 2 场景需要安装 Half-Life 2。', 'zh-tw': 'Half-Life 2 場景需要安裝 Half-Life 2。'
	},
	livebg_hl2_off: {
		'en': 'Half-Life 2 scenes need Half-Life 2 to be enabled in the Games menu.',
		'bg': 'Сцените от Half-Life 2 изискват Half-Life 2 да е включен в менюто Игри.',
		'cs': 'Scény z Half-Life 2 vyžadují zapnutý Half-Life 2 v nabídce Hry.',
		'da': 'Half-Life 2-scener kræver, at Half-Life 2 er slået til i menuen Spil.',
		'de': 'Half-Life-2-Szenen benötigen Half-Life 2, aktiviert im Spiele-Menü.',
		'el': 'Οι σκηνές του Half-Life 2 απαιτούν να είναι ενεργό το Half-Life 2 στο μενού Παιχνίδια.',
		'es-es': 'Las escenas de Half-Life 2 requieren activar Half-Life 2 en el menú Juegos.',
		'et': 'Half-Life 2 stseenide jaoks peab Half-Life 2 olema menüüs Mängud sisse lülitatud.',
		'fi': 'Half-Life 2 -näkymät vaativat, että Half-Life 2 on otettu käyttöön Pelit-valikossa.',
		'fr': "Les scènes de Half-Life 2 nécessitent d'activer Half-Life 2 dans le menu Jeux.",
		'he': 'סצנות Half-Life 2 דורשות להפעיל את Half-Life 2 בתפריט המשחקים.',
		'hr': 'Scene iz Half-Life 2 zahtijevaju uključen Half-Life 2 u izborniku Igre.',
		'hu': 'A Half-Life 2 jelenetekhez engedélyezni kell a Half-Life 2-t a Játékok menüben.',
		'it': 'Le scene di Half-Life 2 richiedono Half-Life 2 attivato nel menu Giochi.',
		'ja': 'Half-Life 2 のシーンを使うには、ゲームメニューで Half-Life 2 を有効にしてください。', 'ko': 'Half-Life 2 장면을 사용하려면 게임 메뉴에서 Half-Life 2를 켜야 합니다.',
		'lt': 'Half-Life 2 scenoms reikia įjungti Half-Life 2 meniu „Žaidimai“.',
		'nl': 'Half-Life 2-scènes vereisen dat Half-Life 2 is ingeschakeld in het menu Games.',
		'no': 'Half-Life 2-scener krever at Half-Life 2 er slått på i Spill-menyen.',
		'pl': 'Sceny z Half-Life 2 wymagają włączenia Half-Life 2 w menu Gry.',
		'pt-br': 'As cenas de Half-Life 2 exigem o Half-Life 2 ativado no menu Jogos.',
		'pt-pt': 'As cenas de Half-Life 2 exigem o Half-Life 2 ativado no menu Jogos.',
		'ru': 'Для сцен Half-Life 2 включите Half-Life 2 в меню «Игры».', 'sk': 'Scény z Half-Life 2 vyžadujú zapnutý Half-Life 2 v ponuke Hry.',
		'sv-se': 'Half-Life 2-scener kräver att Half-Life 2 är aktiverat i menyn Spel.', 'th': 'ฉากของ Half-Life 2 ต้องเปิด Half-Life 2 ในเมนูเกม',
		'tr': 'Half-Life 2 sahneleri için Half-Life 2, Oyunlar menüsünde etkin olmalı.',
		'uk': 'Для сцен Half-Life 2 увімкніть Half-Life 2 у меню «Ігри».', 'vi': 'Các cảnh Half-Life 2 cần bật Half-Life 2 trong menu Trò chơi.',
		'zh-cn': 'Half-Life 2 场景需要在游戏菜单中启用 Half-Life 2。', 'zh-tw': 'Half-Life 2 場景需要在遊戲選單中啟用 Half-Life 2。'
	},
	livebg_hint: {
		'en': 'Experimental. Loads a map behind the menu with its sounds. Addons load with it, so it can take a moment.',
		'bg': 'Експериментално. Зарежда карта със звуците ѝ зад менюто. Добавките се зареждат с нея, така че може да отнеме малко време.',
		'cs': 'Experimentální. Načte za menu mapu i s jejími zvuky. Doplňky se načtou s ní, takže to může chvíli trvat.',
		'da': 'Eksperimentel. Indlæser en bane med dens lyde bag menuen. Addons indlæses også, så det kan tage et øjeblik.',
		'de': 'Experimentell. Lädt eine Karte mit ihren Geräuschen hinter dem Menü. Addons werden mitgeladen, das kann einen Moment dauern.',
		'el': 'Πειραματικό. Φορτώνει έναν χάρτη με τους ήχους του πίσω από το μενού. Φορτώνονται και τα πρόσθετα, οπότε ίσως πάρει λίγο χρόνο.',
		'es-es': 'Experimental. Carga un mapa con sus sonidos detrás del menú. Los addons también se cargan, así que puede tardar un poco.',
		'et': 'Eksperimentaalne. Laadib menüü taha kaardi koos helidega. Lisandmoodulid laaditakse ka, nii et see võib veidi aega võtta.',
		'fi': 'Kokeellinen. Lataa kartan äänineen valikon taakse. Lisäosat latautuvat mukana, joten se voi kestää hetken.',
		'fr': 'Expérimental. Charge une carte avec ses sons derrière le menu. Les addons se chargent aussi, cela peut prendre un moment.',
		'he': 'ניסיוני. טוען מפה עם הצלילים שלה מאחורי התפריט. גם התוספים נטענים איתה, כך שזה עשוי לקחת רגע.',
		'hr': 'Eksperimentalno. Učitava mapu sa zvukovima iza izbornika. Dodaci se učitavaju s njom, pa može potrajati.',
		'hu': 'Kísérleti. Egy pályát tölt be a menü mögé a hangjaival együtt. A kiegészítők is betöltődnek, így eltarthat egy ideig.',
		'it': 'Sperimentale. Carica una mappa con i suoi suoni dietro il menu. Si caricano anche gli addon, quindi può richiedere un momento.',
		'ja': '実験的機能。メニューの背後にマップをサウンド付きで読み込みます。アドオンも一緒に読み込まれるため、少し時間がかかることがあります。',
		'ko': '실험적 기능. 메뉴 뒤에 소리와 함께 맵을 불러옵니다. 애드온도 함께 불러오므로 시간이 조금 걸릴 수 있습니다.',
		'lt': 'Eksperimentinė. Už meniu įkelia žemėlapį su jo garsais. Kartu įkeliami ir priedai, todėl gali šiek tiek užtrukti.',
		'nl': 'Experimenteel. Laadt een map met geluid achter het menu. Addons laden mee, dus het kan even duren.',
		'no': 'Eksperimentell. Laster et kart med lydene bak menyen. Tillegg lastes også, så det kan ta litt tid.',
		'pl': 'Eksperymentalne. Wczytuje mapę z jej dźwiękami za menu. Dodatki wczytują się razem z nią, więc może to chwilę potrwać.',
		'pt-br': 'Experimental. Carrega um mapa com seus sons atrás do menu. Os addons carregam junto, então pode demorar um pouco.',
		'pt-pt': 'Experimental. Carrega um mapa com os seus sons atrás do menu. Os addons carregam também, por isso pode demorar um pouco.',
		'ru': 'Экспериментально. Загружает карту со звуками за меню. Аддоны загружаются вместе с ней, поэтому это может занять время.',
		'sk': 'Experimentálne. Načíta za menu mapu aj s jej zvukmi. Doplnky sa načítajú s ňou, takže to môže chvíľu trvať.',
		'sv-se': 'Experimentell. Laddar en karta med ljud bakom menyn. Tillägg laddas också, så det kan ta en stund.',
		'th': 'ทดลองใช้ โหลดแผนที่พร้อมเสียงไว้หลังเมนู แอดออนจะโหลดตามไปด้วย จึงอาจใช้เวลาสักครู่',
		'tr': 'Deneysel. Menünün arkasında sesleriyle birlikte bir harita yükler. Eklentiler de onunla yüklendiği için biraz sürebilir.',
		'uk': 'Експериментально. Завантажує мапу зі звуками за меню. Аддони завантажуються разом із нею, тож це може зайняти час.',
		'vi': 'Thử nghiệm. Tải một bản đồ kèm âm thanh phía sau menu. Addon cũng được tải theo nên có thể mất một lúc.',
		'zh-cn': '实验性功能。在菜单后方加载带有音效的地图。插件也会随之加载，可能需要一点时间。', 'zh-tw': '實驗性功能。在選單後方載入帶有音效的地圖。模組也會一併載入，可能需要一點時間。'
	},
	livebg_auto: {
		'en': 'The game closed before the live background finished loading, so it was turned off. You can turn it on again in Settings.',
		'bg': 'Играта се затвори, преди живият фон да се зареди докрай, затова той беше изключен. Можеш да го включиш отново в Настройки.',
		'cs': 'Hra se zavřela dřív, než se živé pozadí stihlo načíst, proto bylo vypnuto. Znovu ho můžeš zapnout v Nastavení.',
		'da': 'Spillet lukkede, før den levende baggrund var indlæst, så den blev slået fra. Du kan slå den til igen i Indstillinger.',
		'de': 'Das Spiel wurde geschlossen, bevor der Live-Hintergrund fertig geladen war, deshalb wurde er deaktiviert. Du kannst ihn in den Einstellungen wieder aktivieren.', 'el': 'Το παιχνίδι έκλεισε πριν φορτώσει πλήρως το ζωντανό φόντο, γι’ αυτό απενεργοποιήθηκε. Μπορείς να το ενεργοποιήσεις ξανά στις Ρυθμίσεις.', 'es-es': 'El juego se cerró antes de que el fondo en vivo terminara de cargar, así que se ha desactivado. Puedes volver a activarlo en Ajustes.', 'et': 'Mäng sulgus enne, kui elav taust jõudis laadida, seega lülitati see välja. Saad selle Seadetes uuesti sisse lülitada.', 'fi': 'Peli sulkeutui ennen kuin elävä tausta ehti latautua, joten se poistettiin käytöstä. Voit ottaa sen uudelleen käyttöön Asetuksissa.', 'fr': 'Le jeu s’est fermé avant la fin du chargement de l’arrière-plan animé, il a donc été désactivé. Vous pouvez le réactiver dans les Paramètres.', 'he': 'המשחק נסגר לפני שהרקע החי סיים להיטען, ולכן הוא כובה. אפשר להפעיל אותו שוב בהגדרות.', 'hr': 'Igra se zatvorila prije nego što se živa pozadina učitala, pa je isključena. Možeš je ponovno uključiti u Postavkama.', 'hu': 'A játék bezárult, mielőtt az élő háttér betöltődött volna, ezért ki lett kapcsolva. A Beállításokban újra bekapcsolhatod.', 'it': 'Il gioco si è chiuso prima che lo sfondo dal vivo finisse di caricarsi, quindi è stato disattivato. Puoi riattivarlo nelle Impostazioni.', 'ja': 'ライブ背景の読み込みが終わる前にゲームが終了したため、オフにしました。設定からもう一度オンにできます。', 'ko': '라이브 배경을 모두 불러오기 전에 게임이 종료되어 배경을 껐습니다. 설정에서 다시 켤 수 있습니다.', 'lt': 'Žaidimas užsidarė anksčiau, nei spėjo įsikelti gyvas fonas, todėl jis buvo išjungtas. Jį vėl gali įjungti Nustatymuose.', 'nl': 'Het spel werd gesloten voordat de live-achtergrond klaar was met laden, dus die is uitgezet. Je kunt hem weer aanzetten in Instellingen.', 'no': 'Spillet ble lukket før den levende bakgrunnen var ferdig lastet, så den ble slått av. Du kan slå den på igjen i Innstillinger.', 'pl': 'Gra została zamknięta, zanim żywe tło zdążyło się wczytać, więc zostało wyłączone. Możesz włączyć je ponownie w Ustawieniach.', 'pt-br': 'O jogo fechou antes de o fundo ao vivo terminar de carregar, então ele foi desativado. Você pode ativá-lo de novo nas Configurações.', 'pt-pt': 'O jogo fechou antes de o fundo ao vivo acabar de carregar, por isso foi desativado. Podes voltar a ativá-lo nas Definições.', 'ru': 'Игра закрылась до того, как живой фон успел загрузиться, поэтому он был отключён. Его можно снова включить в Настройках.', 'sk': 'Hra sa zavrela skôr, než sa živé pozadie stihlo načítať, preto bolo vypnuté. Znova ho môžeš zapnúť v Nastaveniach.', 'sv-se': 'Spelet stängdes innan den levande bakgrunden hann laddas, så den stängdes av. Du kan slå på den igen i Inställningar.', 'th': 'เกมปิดก่อนที่พื้นหลังสดจะโหลดเสร็จ จึงถูกปิดไว้ คุณเปิดใหม่ได้ในการตั้งค่า', 'tr': 'Canlı arka planın yüklenmesi bitmeden oyun kapandığı için canlı arka plan kapatıldı. Ayarlardan yeniden açabilirsin.', 'uk': 'Гра закрилася раніше, ніж живий фон встиг завантажитися, тому його вимкнено. Його можна знову ввімкнути в Налаштуваннях.', 'vi': 'Trò chơi đã đóng trước khi nền sống động tải xong nên nền này đã được tắt. Bạn có thể bật lại trong Cài đặt.', 'zh-cn': '游戏在实时背景加载完成前就关闭了，因此已将其关闭。你可以在设置中重新开启。', 'zh-tw': '遊戲在即時背景載入完成前就關閉了，因此已將其關閉。你可以在設定中重新開啟。'
	},
	cap_sounds: {
		'en': 'Sounds', 'bg': 'Звуци', 'cs': 'Zvuky', 'da': 'Lyde', 'de': 'Sounds', 'el': 'Ήχοι', 'es-es': 'Sonidos', 'et': 'Helid', 'fi': 'Äänet',
		'fr': 'Sons', 'he': 'צלילים', 'hr': 'Zvukovi', 'hu': 'Hangok', 'it': 'Suoni', 'ja': 'サウンド', 'ko': '사운드', 'lt': 'Garsai', 'nl': 'Geluiden',
		'no': 'Lyder', 'pl': 'Dźwięki', 'pt-br': 'Sons', 'pt-pt': 'Sons', 'ru': 'Звуки', 'sk': 'Zvuky', 'sv-se': 'Ljud', 'th': 'เสียง',
		'tr': 'Sesler', 'uk': 'Звуки', 'vi': 'Âm thanh', 'zh-cn': '音效', 'zh-tw': '音效'
	},
	preset: {
		'en': 'Preset', 'bg': 'Шаблон', 'cs': 'Předvolba', 'da': 'Forvalg', 'de': 'Vorlage', 'el': 'Προεπιλογή', 'es-es': 'Preajuste',
		'et': 'Eelseade', 'fi': 'Esiasetus', 'fr': 'Préréglage', 'he': 'תבנית', 'hr': 'Predložak', 'hu': 'Előbeállítás', 'ja': 'プリセット', 'ko': '프리셋',
		'lt': 'Šablonas', 'nl': 'Voorinstelling', 'no': 'Forhåndsvalg', 'pl': 'Szablon', 'pt-br': 'Predefinição', 'pt-pt': 'Predefinição',
		'ru': 'Пресет', 'sk': 'Predvoľba', 'sv-se': 'Förval', 'th': 'พรีเซ็ต', 'tr': 'Ön ayar', 'uk': 'Пресет', 'vi': 'Cài sẵn', 'zh-cn': '预设',
		'zh-tw': '預設集'
	},
	lo_centered: {
		'en': 'Centered', 'bg': 'Центрирано', 'cs': 'Na střed', 'da': 'Centreret', 'de': 'Zentriert', 'el': 'Στο κέντρο', 'es-es': 'Centrado',
		'et': 'Keskel', 'fi': 'Keskitetty', 'fr': 'Centré', 'he': 'ממורכז', 'hr': 'Centrirano', 'hu': 'Középre', 'it': 'Centrato', 'ja': '中央',
		'ko': '중앙', 'lt': 'Centre', 'nl': 'Gecentreerd', 'no': 'Sentrert', 'pl': 'Środek', 'pt-br': 'Centralizado', 'pt-pt': 'Centrado',
		'ru': 'По центру', 'sk': 'Na stred', 'sv-se': 'Centrerad', 'th': 'กึ่งกลาง', 'tr': 'Ortalanmış', 'uk': 'По центру', 'vi': 'Giữa',
		'zh-cn': '居中', 'zh-tw': '置中'
	},
	lo_vanillaright: {
		'en': 'Vanilla Right', 'bg': 'Vanilla вдясно', 'cs': 'Vanilla vpravo', 'da': 'Vanilla højre', 'de': 'Vanilla rechts', 'el': 'Vanilla δεξιά',
		'en-pt': 'Vanilla Starboard', 'es-es': 'Vanilla derecha', 'et': 'Vanilla parem', 'fi': 'Vanilla oikea', 'fr': 'Vanilla droite',
		'he': 'Vanilla ימין', 'hr': 'Vanilla desno', 'hu': 'Vanilla jobb', 'it': 'Vanilla destra', 'ja': 'バニラ 右', 'ko': '바닐라 오른쪽',
		'lt': 'Vanilla dešinė', 'nl': 'Vanilla rechts', 'no': 'Vanilla høyre', 'pl': 'Vanilla prawo', 'pt-br': 'Vanilla direita',
		'pt-pt': 'Vanilla direita', 'ru': 'Ванилла справа', 'sk': 'Vanilla vpravo', 'sv-se': 'Vanilla höger', 'th': 'ดั้งเดิม ขวา',
		'tr': 'Vanilla sağ', 'uk': 'Ваніла справа', 'vi': 'Vanilla phải', 'zh-cn': '原版 右', 'zh-tw': '原版 右'
	},
	lo_vanilla: { 'en': 'Vanilla', 'ja': 'バニラ', 'ko': '바닐라', 'ru': 'Ванилла', 'uk': 'Ваніла', 'th': 'ดั้งเดิม', 'zh-cn': '原版', 'zh-tw': '原版' },
	lo_cinematic: {
		'en': 'Horizontal', 'bg': 'Хоризонтален', 'cs': 'Vodorovný', 'da': 'Vandret', 'de': 'Horizontal', 'el': 'Οριζόντιο', 'es-es': 'Horizontal',
		'et': 'Horisontaalne', 'fi': 'Vaakasuora', 'fr': 'Horizontal', 'he': 'אופקי', 'hr': 'Vodoravno', 'hu': 'Vízszintes', 'it': 'Orizzontale',
		'ja': '横並び', 'ko': '가로형', 'lt': 'Horizontalus', 'nl': 'Horizontaal', 'no': 'Vannrett', 'pl': 'Poziomy', 'pt-br': 'Horizontal',
		'pt-pt': 'Horizontal', 'ru': 'Горизонтальный', 'sk': 'Vodorovný', 'sv-se': 'Horisontell', 'th': 'แนวนอน', 'tr': 'Yatay',
		'uk': 'Горизонтальний', 'vi': 'Ngang', 'zh-cn': '横向', 'zh-tw': '橫向'
	},
	lo_modern: {
		'en': 'Modern', 'bg': 'Модерен', 'cs': 'Moderní', 'da': 'Moderne', 'de': 'Modern', 'el': 'Μοντέρνο', 'es-es': 'Moderno', 'et': 'Kaasaegne',
		'fi': 'Moderni', 'fr': 'Moderne', 'he': 'מודרני', 'hr': 'Moderno', 'hu': 'Modern', 'it': 'Moderno', 'ja': 'モダン', 'ko': '모던', 'lt': 'Modernus',
		'nl': 'Modern', 'no': 'Moderne', 'pl': 'Nowoczesny', 'pt-br': 'Moderno', 'pt-pt': 'Moderno', 'ru': 'Современный', 'sk': 'Moderný',
		'sv-se': 'Modern', 'th': 'โมเดิร์น', 'tr': 'Modern', 'uk': 'Сучасний', 'vi': 'Hiện đại', 'zh-cn': '现代', 'zh-tw': '現代'
	},
	main_menu_text: {
		'en': 'Main menu text', 'bg': 'Текст на менюто', 'cs': 'Text menu', 'da': 'Menutekst', 'de': 'Menütext', 'el': 'Κείμενο μενού',
		'es-es': 'Texto del menú', 'et': 'Menüü tekst', 'fi': 'Valikon teksti', 'fr': 'Texte du menu', 'he': 'טקסט תפריט', 'hr': 'Tekst izbornika',
		'hu': 'Menü szöveg', 'it': 'Testo del menu', 'ja': 'メニュー文字', 'ko': '메뉴 텍스트', 'lt': 'Meniu tekstas', 'nl': 'Menutekst', 'no': 'Menytekst',
		'pl': 'Tekst menu', 'pt-br': 'Texto do menu', 'pt-pt': 'Texto do menu', 'ru': 'Текст меню', 'sk': 'Text menu', 'sv-se': 'Menytext',
		'th': 'ข้อความเมนู', 'tr': 'Menü yazısı', 'uk': 'Текст меню', 'vi': 'Chữ menu', 'zh-cn': '菜单文字', 'zh-tw': '選單文字'
	},
	horizontal: {
		'en': 'Horizontal', 'bg': 'Хоризонтално', 'cs': 'Vodorovně', 'da': 'Vandret', 'de': 'Horizontal', 'el': 'Οριζόντια', 'et': 'Horisontaal',
		'fi': 'Vaaka', 'fr': 'Horizontal', 'he': 'אופקי', 'hr': 'Vodoravno', 'hu': 'Vízszintes', 'it': 'Orizzontale', 'ja': '横', 'ko': '가로',
		'lt': 'Horizontaliai', 'nl': 'Horizontaal', 'no': 'Horisontal', 'pl': 'Poziomo', 'ru': 'Горизонталь', 'sk': 'Vodorovne',
		'sv-se': 'Horisontell', 'th': 'แนวนอน', 'tr': 'Yatay', 'uk': 'Горизонталь', 'vi': 'Ngang', 'zh-cn': '水平', 'zh-tw': '水平'
	},
	vertical: {
		'en': 'Vertical', 'bg': 'Вертикално', 'cs': 'Svisle', 'da': 'Lodret', 'de': 'Vertikal', 'el': 'Κάθετα', 'et': 'Vertikaal', 'fi': 'Pysty',
		'he': 'אנכי', 'hr': 'Okomito', 'hu': 'Függőleges', 'it': 'Verticale', 'ja': '縦', 'ko': '세로', 'lt': 'Vertikaliai', 'nl': 'Verticaal',
		'no': 'Vertikal', 'pl': 'Pionowo', 'ru': 'Вертикаль', 'sk': 'Zvisle', 'sv-se': 'Vertikal', 'th': 'แนวตั้ง', 'tr': 'Dikey', 'uk': 'Вертикаль',
		'vi': 'Dọc', 'zh-cn': '垂直', 'zh-tw': '垂直'
	},
	alignment: {
		'en': 'Alignment', 'bg': 'Подравняване', 'cs': 'Zarovnání', 'da': 'Justering', 'de': 'Ausrichtung', 'el': 'Στοίχιση', 'es-es': 'Alineación',
		'et': 'Joondus', 'fi': 'Tasaus', 'fr': 'Alignement', 'he': 'יישור', 'hr': 'Poravnanje', 'hu': 'Igazítás', 'it': 'Allineamento', 'ja': '配置',
		'ko': '정렬', 'lt': 'Lygiavimas', 'nl': 'Uitlijning', 'no': 'Justering', 'pl': 'Wyrównanie', 'pt-br': 'Alinhamento', 'pt-pt': 'Alinhamento',
		'ru': 'Выравнивание', 'sk': 'Zarovnanie', 'sv-se': 'Justering', 'th': 'การจัดแนว', 'tr': 'Hizalama', 'uk': 'Вирівнювання', 'vi': 'Căn chỉnh',
		'zh-cn': '对齐', 'zh-tw': '對齊'
	},
	al_left: {
		'en': 'Left', 'bg': 'Ляво', 'cs': 'Vlevo', 'da': 'Venstre', 'de': 'Links', 'el': 'Αριστερά', 'es-es': 'Izquierda', 'et': 'Vasak',
		'fi': 'Vasen', 'fr': 'Gauche', 'he': 'שמאל', 'hr': 'Lijevo', 'hu': 'Balra', 'it': 'Sinistra', 'ja': '左', 'ko': '왼쪽', 'lt': 'Kairė',
		'nl': 'Links', 'no': 'Venstre', 'pl': 'Lewo', 'pt-br': 'Esquerda', 'pt-pt': 'Esquerda', 'ru': 'Слева', 'sk': 'Vľavo', 'sv-se': 'Vänster',
		'th': 'ซ้าย', 'tr': 'Sol', 'uk': 'Ліворуч', 'vi': 'Trái', 'zh-cn': '左', 'zh-tw': '左'
	},
	al_center: {
		'en': 'Center', 'bg': 'Център', 'cs': 'Střed', 'da': 'Midt', 'de': 'Mitte', 'el': 'Κέντρο', 'es-es': 'Centro', 'et': 'Kesk', 'fi': 'Keski',
		'fr': 'Centre', 'he': 'מרכז', 'hr': 'Sredina', 'hu': 'Közép', 'it': 'Centro', 'ja': '中央', 'ko': '가운데', 'lt': 'Centras', 'nl': 'Midden',
		'no': 'Midt', 'pl': 'Środek', 'pt-br': 'Centro', 'pt-pt': 'Centro', 'ru': 'Центр', 'sk': 'Stred', 'sv-se': 'Mitten', 'th': 'กลาง',
		'tr': 'Orta', 'uk': 'Центр', 'vi': 'Giữa', 'zh-cn': '中', 'zh-tw': '中'
	},
	al_right: {
		'en': 'Right', 'bg': 'Дясно', 'cs': 'Vpravo', 'da': 'Højre', 'de': 'Rechts', 'el': 'Δεξιά', 'es-es': 'Derecha', 'et': 'Parem', 'fi': 'Oikea',
		'fr': 'Droite', 'he': 'ימין', 'hr': 'Desno', 'hu': 'Jobbra', 'it': 'Destra', 'ja': '右', 'ko': '오른쪽', 'lt': 'Dešinė', 'nl': 'Rechts',
		'no': 'Høyre', 'pl': 'Prawo', 'pt-br': 'Direita', 'pt-pt': 'Direita', 'ru': 'Справа', 'sk': 'Vpravo', 'sv-se': 'Höger', 'th': 'ขวา',
		'tr': 'Sağ', 'uk': 'Праворуч', 'vi': 'Phải', 'zh-cn': '右', 'zh-tw': '右'
	},
	logo: {
		'en': 'Logo', 'bg': 'Лого', 'el': 'Λογότυπο', 'he': 'לוגו', 'ja': 'ロゴ', 'ko': '로고', 'ru': 'Лого', 'uk': 'Лого', 'th': 'โลโก้', 'zh-cn': '标志',
		'zh-tw': '標誌'
	},
	menu_shade: {
		'en': 'Darken', 'bg': 'Затъмняване', 'cs': 'Ztmavit', 'da': 'Mørkere', 'de': 'Abdunkeln', 'el': 'Σκίαση', 'es-es': 'Oscurecer',
		'et': 'Tumenda', 'fi': 'Tummenna', 'fr': 'Assombrir', 'he': 'הכהה', 'hr': 'Zatamni', 'hu': 'Sötétítés', 'it': 'Scurisci', 'ja': '暗くする',
		'ko': '어둡게', 'lt': 'Patamsinti', 'nl': 'Donkerder', 'no': 'Mørkere', 'pl': 'Przyciemnij', 'pt-br': 'Escurecer', 'pt-pt': 'Escurecer',
		'ru': 'Затемнение', 'sk': 'Stmaviť', 'sv-se': 'Mörkare', 'th': 'ทำให้มืด', 'tr': 'Karart', 'uk': 'Затемнення', 'vi': 'Làm tối', 'zh-cn': '变暗',
		'zh-tw': '變暗'
	},
	cap_menu: {
		'en': 'Menu', 'bg': 'Меню', 'cs': 'Menu', 'da': 'Menu', 'de': 'Menü', 'el': 'Μενού', 'es-es': 'Menú', 'et': 'Menüü', 'fi': 'Valikko',
		'fr': 'Menu', 'he': 'תפריט', 'hr': 'Izbornik', 'hu': 'Menü', 'it': 'Menu', 'ja': 'メニュー', 'ko': '메뉴', 'lt': 'Meniu', 'nl': 'Menu',
		'no': 'Meny', 'pl': 'Menu', 'pt-br': 'Menu', 'pt-pt': 'Menu', 'ru': 'Меню', 'sk': 'Menu', 'sv-se': 'Meny', 'th': 'เมนู', 'tr': 'Menü',
		'uk': 'Меню', 'vi': 'Menu', 'zh-cn': '菜单', 'zh-tw': '選單'
	},
	show_logo: {
		'en': 'Show', 'bg': 'Показване', 'cs': 'Zobrazit', 'da': 'Vis', 'de': 'Anzeigen', 'el': 'Εμφάνιση', 'es-es': 'Mostrar', 'et': 'Näita',
		'fi': 'Näytä', 'fr': 'Afficher', 'he': 'הצג', 'hr': 'Prikaži', 'hu': 'Megjelenítés', 'it': 'Mostra', 'ja': '表示', 'ko': '표시', 'lt': 'Rodyti',
		'nl': 'Tonen', 'no': 'Vis', 'pl': 'Pokaż', 'pt-br': 'Mostrar', 'pt-pt': 'Mostrar', 'ru': 'Показать', 'sk': 'Zobraziť', 'sv-se': 'Visa',
		'th': 'แสดง', 'tr': 'Göster', 'uk': 'Показати', 'vi': 'Hiện', 'zh-cn': '显示', 'zh-tw': '顯示'
	},
	idle_anim: {
		'en': 'Idle animation', 'bg': 'Анимация при бездействие', 'cs': 'Animace při nečinnosti', 'da': 'Animation ved inaktivitet',
		'de': 'Leerlaufanimation', 'el': 'Κίνηση σε αδράνεια', 'es-es': 'Animación en reposo', 'et': 'Jõudeoleku animatsioon', 'fi': 'Joutoanimaatio',
		'fr': 'Animation d’inactivité', 'he': 'אנימציה בהמתנה', 'hr': 'Animacija u mirovanju', 'hu': 'Tétlenségi animáció',
		'it': 'Animazione di inattività', 'ja': '放置アニメーション', 'ko': '대기 애니메이션', 'lt': 'Neveiklumo animacija', 'nl': 'Animatie bij inactiviteit',
		'no': 'Animasjon ved inaktivitet', 'pl': 'Animacja bezczynności', 'pt-br': 'Animação ociosa', 'pt-pt': 'Animação em repouso',
		'ru': 'Анимация простоя', 'sk': 'Animácia pri nečinnosti', 'sv-se': 'Animation vid inaktivitet', 'th': 'แอนิเมชันขณะว่าง',
		'tr': 'Bekleme animasyonu', 'uk': 'Анімація простою', 'vi': 'Hoạt ảnh khi chờ', 'zh-cn': '闲置动画', 'zh-tw': '閒置動畫'
	},
	size: {
		'en': 'Size', 'bg': 'Размер', 'cs': 'Velikost', 'da': 'Størrelse', 'de': 'Größe', 'el': 'Μέγεθος', 'es-es': 'Tamaño', 'et': 'Suurus',
		'fi': 'Koko', 'fr': 'Taille', 'he': 'גודל', 'hr': 'Veličina', 'hu': 'Méret', 'it': 'Dimensione', 'ja': 'サイズ', 'ko': '크기', 'lt': 'Dydis',
		'nl': 'Grootte', 'no': 'Størrelse', 'pl': 'Rozmiar', 'pt-br': 'Tamanho', 'pt-pt': 'Tamanho', 'ru': 'Размер', 'sk': 'Veľkosť',
		'sv-se': 'Storlek', 'th': 'ขนาด', 'tr': 'Boyut', 'uk': 'Розмір', 'vi': 'Kích cỡ', 'zh-cn': '大小', 'zh-tw': '大小'
	},
	navbar: {
		'en': 'Navbar', 'bg': 'Навигация', 'cs': 'Navigace', 'de': 'Navileiste', 'el': 'Πλοήγηση', 'en-pt': "The riggin'", 'es-es': 'Navegación',
		'et': 'Menüüriba', 'fi': 'Navigointi', 'fr': 'Navigation', 'he': 'סרגל ניווט', 'hr': 'Navigacija', 'hu': 'Navigáció', 'it': 'Navigazione',
		'ja': 'ナビバー', 'ko': '내비 바', 'lt': 'Navigacija', 'nl': 'Navigatiebalk', 'no': 'Navigasjon', 'pl': 'Pasek nawigacji', 'pt-br': 'Navegação',
		'pt-pt': 'Navegação', 'ru': 'Навбар', 'sk': 'Navigácia', 'sv-se': 'Navigering', 'th': 'แถบนำทาง', 'tr': 'Gezinme çubuğu', 'uk': 'Навбар',
		'vi': 'Thanh điều hướng', 'zh-cn': '导航栏', 'zh-tw': '導覽列'
	},
	nav_button: {
		'en': 'Button', 'bg': 'Бутон', 'cs': 'Tlačítko', 'da': 'Knap', 'de': 'Schaltfläche', 'el': 'Κουμπί', 'es-es': 'Botón', 'et': 'Nupp',
		'fi': 'Painike', 'fr': 'Bouton', 'he': 'כפתור', 'hr': 'Gumb', 'hu': 'Gomb', 'it': 'Pulsante', 'ja': 'ボタン', 'ko': '버튼', 'lt': 'Mygtukas',
		'nl': 'Knop', 'no': 'Knapp', 'pl': 'Przycisk', 'pt-br': 'Botão', 'pt-pt': 'Botão', 'ru': 'Кнопка', 'sk': 'Tlačidlo', 'sv-se': 'Knapp',
		'th': 'ปุ่ม', 'tr': 'Düğme', 'uk': 'Кнопка', 'vi': 'Nút', 'zh-cn': '按钮', 'zh-tw': '按鈕'
	},
	t_problems: {
		'en': 'Problems', 'bg': 'Проблеми', 'cs': 'Problémy', 'da': 'Problemer', 'de': 'Probleme', 'el': 'Προβλήματα', 'es-es': 'Problemas',
		'et': 'Probleemid', 'fi': 'Ongelmat', 'fr': 'Problèmes', 'he': 'בעיות', 'hr': 'Problemi', 'hu': 'Problémák', 'it': 'Problemi', 'ja': '問題',
		'ko': '문제점', 'lt': 'Problemos', 'nl': 'Problemen', 'no': 'Problemer', 'pl': 'Problemy', 'pt-br': 'Problemas', 'pt-pt': 'Problemas',
		'ru': 'Проблемы', 'sk': 'Problémy', 'sv-se': 'Problem', 'th': 'ปัญหา', 'tr': 'Sorunlar', 'uk': 'Проблеми', 'vi': 'Những vấn đề',
		'zh-cn': '问题', 'zh-tw': '問題'
	},
	t_games: {
		'en': 'Games', 'bg': 'Игри', 'cs': 'Hry', 'da': 'Spil', 'de': 'Spiele', 'el': 'Παιχνίδια', 'en-pt': 'Ships', 'es-es': 'Juegos',
		'et': 'Mängud', 'fi': 'Pelit', 'fr': 'Jeux', 'he': 'משחקים', 'hr': 'Igre', 'hu': 'Játékok', 'it': 'Giochi', 'ja': 'ゲーム', 'ko': '게임 목록',
		'lt': 'Žaidimai', 'nl': 'Spellen', 'no': 'Spill', 'pl': 'Gry', 'pt-br': 'Jogos', 'pt-pt': 'Jogos', 'ru': 'Игры', 'sk': 'Hry', 'sv-se': 'Spel',
		'th': 'เกม', 'tr': 'Oyunlar', 'uk': 'Ігри', 'vi': 'Trò chơi', 'zh-cn': '游戏', 'zh-tw': '遊戲'
	},
	t_gamemode: {
		'en': 'Gamemode', 'bg': 'Режим', 'cs': 'Herní mód', 'da': 'Spiltilstand', 'de': 'Spielmodus', 'el': 'Λειτουργία', 'es-es': 'Modo de juego',
		'et': 'Mängurežiim', 'fi': 'Pelitila', 'fr': 'Mode de jeu', 'he': 'מצב משחק', 'hr': 'Način igre', 'hu': 'Játékmód', 'it': 'Modalità',
		'ja': 'ゲームモード', 'ko': '게임 모드', 'lt': 'Žaidimo režimas', 'nl': 'Spelmodus', 'no': 'Spillmodus', 'pl': 'Tryb gry', 'pt-br': 'Modo de jogo',
		'pt-pt': 'Modo de jogo', 'ru': 'Режим игры', 'sk': 'Herný mód', 'sv-se': 'Spelläge', 'th': 'โหมดเกม', 'tr': 'Oyun modu', 'uk': 'Режим гри',
		'vi': 'Chế độ chơi', 'zh-cn': '游戏模式', 'zh-tw': '遊戲模式'
	},
	t_lang: {
		'en': 'Language', 'bg': 'Език', 'cs': 'Jazyk', 'da': 'Sprog', 'de': 'Sprache', 'el': 'Γλώσσα', 'es-es': 'Idioma', 'et': 'Keel', 'fi': 'Kieli',
		'fr': 'Langue', 'he': 'שפה', 'hr': 'Jezik', 'hu': 'Nyelv', 'it': 'Lingua', 'ja': '言語', 'ko': '언어', 'lt': 'Kalba', 'nl': 'Taal', 'no': 'Språk',
		'pl': 'Język', 'pt-br': 'Idioma', 'pt-pt': 'Idioma', 'ru': 'Язык', 'sk': 'Jazyk', 'sv-se': 'Språk', 'th': 'ภาษา', 'tr': 'Dil', 'uk': 'Мова',
		'vi': 'Ngôn ngữ', 'zh-cn': '语言', 'zh-tw': '語言'
	},
	t_news: {
		'en': 'News', 'bg': 'Новини', 'cs': 'Zprávy', 'da': 'Nyheder', 'de': 'Nachrichten', 'el': 'Νέα', 'es-es': 'Noticias', 'et': 'Uudised',
		'fi': 'Uutiset', 'fr': 'Actualités', 'he': 'חדשות', 'hr': 'Vijesti', 'hu': 'Hírek', 'it': 'Notizie', 'ja': 'ニュース', 'ko': '뉴스',
		'lt': 'Naujienos', 'nl': 'Nieuws', 'no': 'Nyheter', 'pl': 'Aktualności', 'pt-br': 'Notícias', 'pt-pt': 'Notícias', 'ru': 'Новости',
		'sk': 'Správy', 'sv-se': 'Nyheter', 'th': 'ข่าว', 'tr': 'Haberler', 'uk': 'Новини', 'vi': 'Tin tức', 'zh-cn': '新闻', 'zh-tw': '新聞'
	},
	icons_only: {
		'en': 'Icons only', 'bg': 'Само икони', 'cs': 'Jen ikony', 'da': 'Kun ikoner', 'de': 'Nur Icons', 'el': 'Μόνο εικονίδια',
		'es-es': 'Solo iconos', 'et': 'Ainult ikoonid', 'fi': 'Vain kuvakkeet', 'fr': 'Icônes seules', 'he': 'אייקונים בלבד', 'hr': 'Samo ikone',
		'hu': 'Csak ikonok', 'it': 'Solo icone', 'ja': 'アイコンのみ', 'ko': '아이콘만', 'lt': 'Tik piktogramos', 'nl': 'Alleen iconen', 'no': 'Kun ikoner',
		'pl': 'Tylko ikony', 'pt-br': 'Apenas ícones', 'pt-pt': 'Só ícones', 'ru': 'Только иконки', 'sk': 'Len ikony', 'sv-se': 'Endast ikoner',
		'th': 'ไอคอนเท่านั้น', 'tr': 'Sadece ikonlar', 'uk': 'Лише іконки', 'vi': 'Chỉ biểu tượng', 'zh-cn': '仅图标', 'zh-tw': '僅圖示'
	},
	loading_screen: {
		'en': 'Loading screen', 'bg': 'Екран за зареждане', 'cs': 'Načítací obrazovka', 'da': 'Indlæsningsskærm', 'de': 'Ladebildschirm',
		'el': 'Οθόνη φόρτωσης', 'en-pt': "Loadin' screen", 'es-es': 'Pantalla de carga', 'et': 'Laadimisekraan', 'fi': 'Latausruutu',
		'fr': 'Écran de chargement', 'he': 'מסך טעינה', 'hr': 'Zaslon učitavanja', 'hu': 'Betöltőképernyő', 'it': 'Schermata di caricamento',
		'ja': 'ロード画面', 'ko': '로딩 화면', 'lt': 'Įkėlimo ekranas', 'nl': 'Laadscherm', 'no': 'Lasteskjerm', 'pl': 'Ekran ładowania',
		'pt-br': 'Tela de carregamento', 'pt-pt': 'Ecrã de carregamento', 'ru': 'Экран загрузки', 'sk': 'Načítavacia obrazovka',
		'sv-se': 'Laddningsskärm', 'th': 'หน้าจอโหลด', 'tr': 'Yükleme ekranı', 'uk': 'Екран завантаження', 'vi': 'Màn hình tải', 'zh-cn': '加载画面',
		'zh-tw': '載入畫面'
	},
	width: {
		'en': 'Width', 'bg': 'Ширина', 'cs': 'Šířka', 'da': 'Bredde', 'de': 'Breite', 'el': 'Πλάτος', 'es-es': 'Ancho', 'et': 'Laius', 'fi': 'Leveys',
		'fr': 'Largeur', 'he': 'רוחב', 'hr': 'Širina', 'hu': 'Szélesség', 'it': 'Larghezza', 'ja': '幅', 'ko': '너비', 'lt': 'Plotis', 'nl': 'Breedte',
		'no': 'Bredde', 'pl': 'Szerokość', 'pt-br': 'Largura', 'pt-pt': 'Largura', 'ru': 'Ширина', 'sk': 'Šírka', 'sv-se': 'Bredd', 'th': 'ความกว้าง',
		'tr': 'Genişlik', 'uk': 'Ширина', 'vi': 'Chiều rộng', 'zh-cn': '宽度', 'zh-tw': '寬度'
	},
	bar_thickness: {
		'en': 'Thickness', 'bg': 'Дебелина', 'cs': 'Tloušťka', 'da': 'Tykkelse', 'de': 'Dicke', 'el': 'Πάχος', 'es-es': 'Grosor', 'et': 'Paksus',
		'fi': 'Paksuus', 'fr': 'Épaisseur', 'he': 'עובי', 'hr': 'Debljina', 'hu': 'Vastagság', 'it': 'Spessore', 'ja': '太さ', 'ko': '두께',
		'lt': 'Storis', 'nl': 'Dikte', 'no': 'Tykkelse', 'pl': 'Grubość', 'pt-br': 'Espessura', 'pt-pt': 'Espessura', 'ru': 'Толщина', 'sk': 'Hrúbka',
		'sv-se': 'Tjocklek', 'th': 'ความหนา', 'tr': 'Kalınlık', 'uk': 'Товщина', 'vi': 'Độ dày', 'zh-cn': '粗细', 'zh-tw': '粗細'
	},
	text_size: {
		'en': 'Text size', 'bg': 'Размер на текста', 'cs': 'Velikost textu', 'da': 'Tekststørrelse', 'de': 'Textgröße', 'el': 'Μέγεθος κειμένου',
		'es-es': 'Tamaño del texto', 'et': 'Teksti suurus', 'fi': 'Tekstin koko', 'fr': 'Taille du texte', 'he': 'גודל טקסט', 'hr': 'Veličina teksta',
		'hu': 'Szövegméret', 'it': 'Dimensione testo', 'ja': 'テキストサイズ', 'ko': '텍스트 크기', 'lt': 'Teksto dydis', 'nl': 'Tekstgrootte',
		'no': 'Tekststørrelse', 'pl': 'Rozmiar tekstu', 'pt-br': 'Tamanho do texto', 'pt-pt': 'Tamanho do texto', 'ru': 'Размер текста',
		'sk': 'Veľkosť textu', 'sv-se': 'Textstorlek', 'th': 'ขนาดข้อความ', 'tr': 'Metin boyutu', 'uk': 'Розмір тексту', 'vi': 'Cỡ văn bản',
		'zh-cn': '文字大小', 'zh-tw': '文字大小'
	},
	progress_bar: {
		'en': 'Progress bar', 'bg': 'Лента за напредък', 'cs': 'Ukazatel průběhu', 'da': 'Statuslinje', 'de': 'Fortschrittsbalken',
		'el': 'Γραμμή προόδου', 'es-es': 'Barra de progreso', 'et': 'Edenemisriba', 'fi': 'Edistymispalkki', 'fr': 'Barre de progression',
		'he': 'סרגל התקדמות', 'hr': 'Traka napretka', 'hu': 'Folyamatjelző', 'it': 'Barra di avanzamento', 'ja': 'プログレスバー', 'ko': '진행률 표시줄',
		'lt': 'Eigos juosta', 'nl': 'Voortgangsbalk', 'no': 'Fremdriftslinje', 'pl': 'Pasek postępu', 'pt-br': 'Barra de progresso',
		'pt-pt': 'Barra de progresso', 'ru': 'Полоса загрузки', 'sk': 'Indikátor priebehu', 'sv-se': 'Förloppsindikator', 'th': 'แถบความคืบหน้า',
		'tr': 'İlerleme çubuğu', 'uk': 'Смуга завантаження', 'vi': 'Thanh tiến trình', 'zh-cn': '进度条', 'zh-tw': '進度列'
	},
	ld_style: {
		'en': 'Style', 'bg': 'Стил', 'cs': 'Styl', 'da': 'Stil', 'de': 'Stil', 'el': 'Στυλ', 'es-es': 'Estilo', 'et': 'Stiil', 'fi': 'Tyyli',
		'fr': 'Style', 'he': 'סגנון', 'hr': 'Stil', 'hu': 'Stílus', 'it': 'Stile', 'ja': 'スタイル', 'ko': '스타일', 'lt': 'Stilius', 'nl': 'Stijl',
		'no': 'Stil', 'pl': 'Styl', 'pt-br': 'Estilo', 'pt-pt': 'Estilo', 'ru': 'Стиль', 'sk': 'Štýl', 'sv-se': 'Stil', 'th': 'สไตล์', 'tr': 'Stil',
		'uk': 'Стиль', 'vi': 'Kiểu', 'zh-cn': '样式', 'zh-tw': '樣式'
	},
	ls_round: {
		'en': 'Round', 'bg': 'Заоблен', 'cs': 'Oblé', 'da': 'Rund', 'de': 'Rund', 'el': 'Στρογγυλό', 'es-es': 'Redondo', 'et': 'Ümar', 'fi': 'Pyöreä',
		'fr': 'Arrondi', 'he': 'מעוגל', 'hr': 'Zaobljeno', 'hu': 'Kerek', 'it': 'Arrotondato', 'ja': '角丸', 'ko': '둥글게', 'lt': 'Apvalus', 'nl': 'Rond',
		'no': 'Rund', 'pl': 'Zaokrąglony', 'pt-br': 'Arredondado', 'pt-pt': 'Arredondado', 'ru': 'Круглый', 'sk': 'Oblé', 'sv-se': 'Rund', 'th': 'มน',
		'tr': 'Yuvarlak', 'uk': 'Круглий', 'vi': 'Bo tròn', 'zh-cn': '圆角', 'zh-tw': '圓角'
	},
	ls_square: {
		'en': 'Square', 'bg': 'Ъгловат', 'cs': 'Hranaté', 'da': 'Kantet', 'de': 'Eckig', 'el': 'Γωνιώδες', 'es-es': 'Recto', 'et': 'Nurgeline',
		'fi': 'Kulmikas', 'fr': 'Carré', 'he': 'מרובע', 'hr': 'Uglato', 'hu': 'Szögletes', 'it': 'Squadrato', 'ja': '直角', 'ko': '각지게',
		'lt': 'Kampuotas', 'nl': 'Hoekig', 'no': 'Kantet', 'pl': 'Kanciasty', 'pt-br': 'Reto', 'pt-pt': 'Reto', 'ru': 'Прямой', 'sk': 'Hranaté',
		'sv-se': 'Kantig', 'th': 'เหลี่ยม', 'tr': 'Köşeli', 'uk': 'Прямий', 'vi': 'Vuông', 'zh-cn': '直角', 'zh-tw': '直角'
	},
	ls_blocks: {
		'en': 'Blocks', 'bg': 'Блокове', 'cs': 'Bloky', 'da': 'Blokke', 'de': 'Blöcke', 'el': 'Μπλοκ', 'es-es': 'Bloques', 'et': 'Plokid',
		'fi': 'Lohkot', 'fr': 'Blocs', 'he': 'בלוקים', 'hr': 'Blokovi', 'hu': 'Blokkok', 'it': 'Blocchi', 'ja': 'ブロック', 'ko': '블록', 'lt': 'Blokai',
		'nl': 'Blokken', 'no': 'Blokker', 'pl': 'Bloki', 'pt-br': 'Blocos', 'pt-pt': 'Blocos', 'ru': 'Блоки', 'sk': 'Bloky', 'sv-se': 'Block',
		'th': 'บล็อก', 'tr': 'Bloklar', 'uk': 'Блоки', 'vi': 'Khối', 'zh-cn': '方块', 'zh-tw': '方塊'
	},
	corners: {
		'en': 'Corners', 'bg': 'Ъгли', 'cs': 'Rohy', 'da': 'Hjørner', 'de': 'Ecken', 'el': 'Γωνίες', 'es-es': 'Esquinas', 'et': 'Nurgad',
		'fi': 'Kulmat', 'fr': 'Coins', 'he': 'פינות', 'hr': 'Kutovi', 'hu': 'Sarkok', 'it': 'Angoli', 'ja': '角', 'ko': '모서리', 'lt': 'Kampai',
		'nl': 'Hoeken', 'no': 'Hjørner', 'pl': 'Narożniki', 'pt-br': 'Cantos', 'pt-pt': 'Cantos', 'ru': 'Углы', 'sk': 'Rohy', 'sv-se': 'Hörn',
		'th': 'มุม', 'tr': 'Köşeler', 'uk': 'Кути', 'vi': 'Góc', 'zh-cn': '边角', 'zh-tw': '邊角'
	},
	server_info: {
		'en': 'Server info', 'bg': 'Информация за сървъра', 'cs': 'Informace o serveru', 'da': 'Serverinfo', 'de': 'Serverinfo',
		'el': 'Πληροφορίες διακομιστή', 'es-es': 'Info del servidor', 'et': 'Serveri teave', 'fi': 'Palvelimen tiedot', 'fr': 'Infos du serveur',
		'he': 'פרטי שרת', 'hr': 'Podaci o poslužitelju', 'hu': 'Szerverinfó', 'it': 'Info server', 'ja': 'サーバー情報', 'ko': '서버 정보',
		'lt': 'Serverio informacija', 'nl': 'Serverinfo', 'no': 'Serverinfo', 'pl': 'Informacje o serwerze', 'pt-br': 'Info do servidor',
		'pt-pt': 'Info do servidor', 'ru': 'Инфо о сервере', 'sk': 'Informácie o serveri', 'sv-se': 'Serverinfo', 'th': 'ข้อมูลเซิร์ฟเวอร์',
		'tr': 'Sunucu bilgisi', 'uk': 'Інфо про сервер', 'vi': 'Thông tin máy chủ', 'zh-cn': '服务器信息', 'zh-tw': '伺服器資訊'
	},
	upd_available: {
		'en': 'Update available', 'bg': 'Налична е актуализация', 'cs': 'Je k dispozici aktualizace', 'da': 'Opdatering tilgængelig',
		'de': 'Update verfügbar', 'el': 'Διαθέσιμη ενημέρωση', 'es-es': 'Actualización disponible', 'et': 'Uuendus saadaval',
		'fi': 'Päivitys saatavilla', 'fr': 'Mise à jour disponible', 'he': 'עדכון זמין', 'hr': 'Dostupno ažuriranje', 'hu': 'Frissítés érhető el',
		'it': 'Aggiornamento disponibile', 'ja': 'アップデートがあります', 'ko': '업데이트 가능', 'lt': 'Yra naujinys', 'nl': 'Update beschikbaar',
		'no': 'Oppdatering tilgjengelig', 'pl': 'Dostępna aktualizacja', 'pt-br': 'Atualização disponível', 'pt-pt': 'Atualização disponível',
		'ru': 'Доступно обновление', 'sk': 'Je k dispozícii aktualizácia', 'sv-se': 'Uppdatering tillgänglig', 'th': 'มีอัปเดตใหม่',
		'tr': 'Güncelleme mevcut', 'uk': 'Доступне оновлення', 'vi': 'Có bản cập nhật', 'zh-cn': '有可用更新', 'zh-tw': '有可用的更新'
	},
	upd_installed: {
		'en': 'Installed', 'bg': 'Инсталирана', 'cs': 'Nainstalováno', 'da': 'Installeret', 'de': 'Installiert', 'el': 'Εγκατεστημένη',
		'es-es': 'Instalada', 'et': 'Paigaldatud', 'fi': 'Asennettu', 'fr': 'Installée', 'he': 'מותקנת', 'hr': 'Instalirano', 'hu': 'Telepítve',
		'it': 'Installata', 'ja': 'インストール済み', 'ko': '설치된 버전', 'lt': 'Įdiegta', 'nl': 'Geïnstalleerd', 'no': 'Installert', 'pl': 'Zainstalowana',
		'pt-br': 'Instalada', 'pt-pt': 'Instalada', 'ru': 'Установлена', 'sk': 'Nainštalované', 'sv-se': 'Installerad', 'th': 'ที่ติดตั้งอยู่',
		'tr': 'Yüklü', 'uk': 'Встановлена', 'vi': 'Đã cài đặt', 'zh-cn': '已安装', 'zh-tw': '已安裝'
	},
	upd_download: {
		'en': 'Download', 'bg': 'Изтегли', 'cs': 'Stáhnout', 'da': 'Download', 'de': 'Herunterladen', 'el': 'Λήψη', 'es-es': 'Descargar',
		'et': 'Laadi alla', 'fi': 'Lataa', 'fr': 'Télécharger', 'he': 'הורדה', 'hr': 'Preuzmi', 'hu': 'Letöltés', 'it': 'Scarica', 'ja': 'ダウンロード',
		'ko': '다운로드', 'lt': 'Atsisiųsti', 'nl': 'Downloaden', 'no': 'Last ned', 'pl': 'Pobierz', 'pt-br': 'Baixar', 'pt-pt': 'Transferir',
		'ru': 'Скачать', 'sk': 'Stiahnuť', 'sv-se': 'Ladda ner', 'th': 'ดาวน์โหลด', 'tr': 'İndir', 'uk': 'Завантажити', 'vi': 'Tải xuống',
		'zh-cn': '下载', 'zh-tw': '下載'
	},
	upd_whatsnew: {
		'en': 'What’s new', 'bg': 'Какво ново', 'cs': 'Co je nového', 'da': 'Nyheder', 'de': 'Neuigkeiten', 'el': 'Τι νέο υπάρχει',
		'es-es': 'Novedades', 'et': 'Mis on uut', 'fi': 'Uutta', 'fr': 'Nouveautés', 'he': 'מה חדש', 'hr': 'Što je novo', 'hu': 'Újdonságok',
		'it': 'Novità', 'ja': '更新内容', 'ko': '새로운 기능', 'lt': 'Kas naujo', 'nl': 'Wat is er nieuw', 'no': 'Nyheter', 'pl': 'Co nowego',
		'pt-br': 'Novidades', 'pt-pt': 'Novidades', 'ru': 'Что нового', 'sk': 'Čo je nové', 'sv-se': 'Nyheter', 'th': 'มีอะไรใหม่',
		'tr': 'Yenilikler', 'uk': 'Що нового', 'vi': 'Có gì mới', 'zh-cn': '更新内容', 'zh-tw': '更新內容'
	},
	upd_uptodate: {
		'en': 'Up to date', 'bg': 'Актуална версия', 'cs': 'Aktuální', 'da': 'Opdateret', 'de': 'Aktuell', 'el': 'Ενημερωμένο',
		'es-es': 'Actualizado', 'et': 'Ajakohane', 'fi': 'Ajan tasalla', 'fr': 'À jour', 'he': 'מעודכן', 'hr': 'Ažurno', 'hu': 'Naprakész',
		'it': 'Aggiornato', 'ja': '最新です', 'ko': '최신 상태', 'lt': 'Naujausia', 'nl': 'Up-to-date', 'no': 'Oppdatert', 'pl': 'Aktualna',
		'pt-br': 'Atualizado', 'pt-pt': 'Atualizado', 'ru': 'Актуальная версия', 'sk': 'Aktuálne', 'sv-se': 'Uppdaterad', 'th': 'เป็นเวอร์ชันล่าสุด',
		'tr': 'Güncel', 'uk': 'Актуальна версія', 'vi': 'Đã cập nhật', 'zh-cn': '已是最新', 'zh-tw': '已是最新'
	},
	upd_latest_msg: {
		'en': 'You’re using the latest version.', 'bg': 'Използваш най-новата версия.', 'cs': 'Používáš nejnovější verzi.',
		'da': 'Du bruger den nyeste version.', 'de': 'Du nutzt die neueste Version.', 'el': 'Χρησιμοποιείς την πιο πρόσφατη έκδοση.',
		'es-es': 'Estás usando la última versión.', 'et': 'Kasutad uusimat versiooni.', 'fi': 'Käytät uusinta versiota.',
		'fr': 'Vous utilisez la dernière version.', 'he': 'מותקנת הגרסה העדכנית ביותר.', 'hr': 'Koristiš najnoviju verziju.',
		'hu': 'A legújabb verziót használod.', 'it': 'Stai usando l’ultima versione.', 'ja': '最新バージョンを使用しています。', 'ko': '최신 버전을 사용 중입니다.',
		'lt': 'Naudoji naujausią versiją.', 'nl': 'Je gebruikt de nieuwste versie.', 'no': 'Du bruker den nyeste versjonen.',
		'pl': 'Używasz najnowszej wersji.', 'pt-br': 'Você está usando a versão mais recente.', 'pt-pt': 'Estás a usar a versão mais recente.',
		'ru': 'Ты используешь последнюю версию.', 'sk': 'Používaš najnovšiu verziu.', 'sv-se': 'Du använder den senaste versionen.',
		'th': 'คุณกำลังใช้เวอร์ชันล่าสุด', 'tr': 'En son sürümü kullanıyorsun.', 'uk': 'Ти використовуєш останню версію.',
		'vi': 'Bạn đang dùng phiên bản mới nhất.', 'zh-cn': '你正在使用最新版本。', 'zh-tw': '你正在使用最新版本。'
	},
	upd_check: {
		'en': 'Check for updates', 'bg': 'Провери за актуализации', 'cs': 'Zkontrolovat aktualizace', 'da': 'Søg efter opdateringer',
		'de': 'Nach Updates suchen', 'el': 'Έλεγχος για ενημερώσεις', 'es-es': 'Buscar actualizaciones', 'et': 'Otsi uuendusi',
		'fi': 'Tarkista päivitykset', 'fr': 'Rechercher des mises à jour', 'he': 'בדיקת עדכונים', 'hr': 'Provjeri ažuriranja',
		'hu': 'Frissítések keresése', 'it': 'Controlla aggiornamenti', 'ja': 'アップデートを確認', 'ko': '업데이트 확인', 'lt': 'Ieškoti naujinių',
		'nl': 'Controleren op updates', 'no': 'Se etter oppdateringer', 'pl': 'Sprawdź aktualizacje', 'pt-br': 'Verificar atualizações',
		'pt-pt': 'Procurar atualizações', 'ru': 'Проверить обновления', 'sk': 'Skontrolovať aktualizácie', 'sv-se': 'Sök efter uppdateringar',
		'th': 'ตรวจหาอัปเดต', 'tr': 'Güncellemeleri denetle', 'uk': 'Перевірити оновлення', 'vi': 'Kiểm tra cập nhật', 'zh-cn': '检查更新',
		'zh-tw': '檢查更新'
	},
	upd_checking: {
		'en': 'Checking…', 'bg': 'Проверка…', 'cs': 'Kontroluji…', 'da': 'Søger…', 'de': 'Suche…', 'el': 'Έλεγχος…', 'es-es': 'Buscando…',
		'et': 'Kontrollin…', 'fi': 'Tarkistetaan…', 'fr': 'Recherche…', 'he': 'בבדיקה…', 'hr': 'Provjera…', 'hu': 'Keresés…', 'it': 'Controllo…',
		'ja': '確認中…', 'ko': '확인 중…', 'lt': 'Tikrinama…', 'nl': 'Controleren…', 'no': 'Søker…', 'pl': 'Sprawdzanie…', 'pt-br': 'Verificando…',
		'pt-pt': 'A procurar…', 'ru': 'Проверка…', 'sk': 'Kontroluje sa…', 'sv-se': 'Söker…', 'th': 'กำลังตรวจสอบ…', 'tr': 'Denetleniyor…',
		'uk': 'Перевірка…', 'vi': 'Đang kiểm tra…', 'zh-cn': '正在检查…', 'zh-tw': '正在檢查…'
	},
	upd_failed: {
		'en': 'Couldn’t check', 'bg': 'Неуспешна проверка', 'cs': 'Nelze zkontrolovat', 'da': 'Kunne ikke søge', 'de': 'Prüfung fehlgeschlagen',
		'el': 'Αποτυχία ελέγχου', 'es-es': 'No se pudo comprobar', 'et': 'Kontrollimine ebaõnnestus', 'fi': 'Tarkistus epäonnistui',
		'fr': 'Échec de la vérification', 'he': 'הבדיקה נכשלה', 'hr': 'Provjera nije uspjela', 'hu': 'Nem sikerült ellenőrizni',
		'it': 'Controllo non riuscito', 'ja': '確認できませんでした', 'ko': '확인할 수 없음', 'lt': 'Nepavyko patikrinti', 'nl': 'Controle mislukt',
		'no': 'Kunne ikke sjekke', 'pl': 'Nie udało się sprawdzić', 'pt-br': 'Não foi possível verificar', 'pt-pt': 'Não foi possível verificar',
		'ru': 'Не удалось проверить', 'sk': 'Nepodarilo sa skontrolovať', 'sv-se': 'Kunde inte kontrollera', 'th': 'ตรวจสอบไม่สำเร็จ',
		'tr': 'Denetlenemedi', 'uk': 'Не вдалося перевірити', 'vi': 'Không thể kiểm tra', 'zh-cn': '检查失败', 'zh-tw': '檢查失敗'
	},
	lua_missing_cap: {
		'en': 'Not fully loaded', 'bg': 'Не е заредено напълно', 'cs': 'Nenačteno celé', 'da': 'Ikke helt indlæst', 'de': 'Nicht vollständig geladen',
		'el': 'Δεν φορτώθηκε πλήρως', 'es-es': 'No se cargó del todo', 'et': 'Pole täielikult laaditud', 'fi': 'Ei latautunut kokonaan',
		'fr': 'Pas entièrement chargé', 'he': 'לא נטען במלואו', 'hr': 'Nije potpuno učitano', 'hu': 'Nem töltődött be teljesen',
		'it': 'Non caricato del tutto', 'ja': '一部が読み込まれていません', 'ko': '일부가 로드되지 않았습니다', 'lt': 'Įkelta ne visiškai', 'nl': 'Niet volledig geladen',
		'no': 'Ikke fullstendig lastet', 'pl': 'Nie wczytano w całości', 'pt-br': 'Não carregou por completo', 'pt-pt': 'Não carregou por completo',
		'ru': 'Загружено не полностью', 'sk': 'Nenačítané úplne', 'sv-se': 'Inte helt inläst', 'th': 'โหลดไม่ครบ', 'tr': 'Tam yüklenmedi',
		'uk': 'Завантажено не повністю', 'vi': 'Chưa tải đầy đủ', 'zh-cn': '未完全加载', 'zh-tw': '未完全載入'
	},
	lua_missing: {
		'en': 'Run the installer again and pick 2. Update.', 'bg': 'Пусни инсталатора отново и избери 2. Update.',
		'cs': 'Spusť instalátor znovu a vyber 2. Update.', 'da': 'Kør installationsprogrammet igen og vælg 2. Update.',
		'de': 'Starte das Installationsprogramm erneut und wähle 2. Update.', 'el': 'Τρέξε ξανά το πρόγραμμα εγκατάστασης και διάλεξε 2. Update.',
		'es-es': 'Vuelve a ejecutar el instalador y elige 2. Update.', 'et': 'Käivita paigaldaja uuesti ja vali 2. Update.',
		'fi': 'Suorita asennusohjelma uudelleen ja valitse 2. Update.', 'fr': 'Relance l’installateur et choisis 2. Update.',
		'he': 'הפעל שוב את תוכנית ההתקנה ובחר 2. Update.', 'hr': 'Ponovno pokreni instalacijski program i odaberi 2. Update.',
		'hu': 'Futtasd újra a telepítőt, és válaszd a 2. Update lehetőséget.', 'it': 'Avvia di nuovo l’installer e scegli 2. Update.',
		'ja': 'インストーラーをもう一度実行し、2. Update を選んでください。', 'ko': '설치 프로그램을 다시 실행하고 2. Update를 선택하세요.',
		'lt': 'Paleisk diegimo programą iš naujo ir pasirink 2. Update.', 'nl': 'Start het installatieprogramma opnieuw en kies 2. Update.',
		'no': 'Kjør installasjonsprogrammet på nytt og velg 2. Update.', 'pl': 'Uruchom instalator ponownie i wybierz 2. Update.',
		'pt-br': 'Execute o instalador novamente e escolha 2. Update.', 'pt-pt': 'Executa o instalador novamente e escolhe 2. Update.',
		'ru': 'Запусти установщик снова и выбери 2. Update.', 'sk': 'Spusti inštalátor znova a vyber 2. Update.',
		'sv-se': 'Kör installationsprogrammet igen och välj 2. Update.', 'th': 'เปิดตัวติดตั้งอีกครั้งแล้วเลือก 2. Update',
		'tr': 'Kurulum dosyasını yeniden çalıştır ve 2. Update’i seç.', 'uk': 'Запусти інсталятор знову й вибери 2. Update.',
		'vi': 'Hãy chạy lại trình cài đặt và chọn 2. Update.', 'zh-cn': '请重新运行安装程序并选择 2. Update。', 'zh-tw': '請重新執行安裝程式並選擇 2. Update。'
	},
	font_default: {
		'en': 'Default', 'bg': 'Стандартен', 'cs': 'Výchozí', 'da': 'Standard', 'de': 'Standard', 'el': 'Προεπιλογή', 'es-es': 'Por defecto',
		'et': 'Vaikimisi', 'fi': 'Oletus', 'fr': 'Par défaut', 'he': 'ברירת מחדל', 'hr': 'Zadani', 'hu': 'Alapértelmezett', 'it': 'Predefinito',
		'ja': 'デフォルト', 'ko': '기본', 'lt': 'Numatytasis', 'nl': 'Standaard', 'no': 'Standard', 'pl': 'Domyślna', 'pt-br': 'Padrão', 'pt-pt': 'Padrão',
		'ru': 'По умолчанию', 'sk': 'Predvolené', 'sv-se': 'Standard', 'th': 'ค่าเริ่มต้น', 'tr': 'Varsayılan', 'uk': 'Типовий', 'vi': 'Mặc định',
		'zh-cn': '默认', 'zh-tw': '預設'
	},
	ld_status_sample: {
		'en': 'Starting Lua...', 'bg': 'Стартиране на Lua...', 'cs': 'Spouštění Lua...', 'da': 'Starter Lua...', 'de': 'Lua wird gestartet...',
		'el': 'Εκκίνηση Lua...', 'en-pt': 'Firin’ up the Lua...', 'es-es': 'Iniciando Lua...', 'et': 'Lua käivitamine...',
		'fi': 'Käynnistetään Luaa...', 'fr': 'Démarrage de Lua...', 'he': 'מפעיל את Lua...', 'hr': 'Pokretanje Lua...', 'hu': 'Lua indítása...',
		'it': 'Avvio di Lua...', 'ja': 'Lua を起動中...', 'ko': 'Lua 시작 중...', 'lt': 'Paleidžiama Lua...', 'nl': 'Lua wordt gestart...',
		'no': 'Starter Lua...', 'pl': 'Uruchamianie Lua...', 'pt-br': 'Iniciando Lua...', 'pt-pt': 'A iniciar Lua...', 'ru': 'Запуск Lua...',
		'sk': 'Spúšťanie Lua...', 'sv-se': 'Startar Lua...', 'th': 'กำลังเริ่ม Lua...', 'tr': 'Lua başlatılıyor...', 'uk': 'Запуск Lua...',
		'vi': 'Đang khởi động Lua...', 'zh-cn': '正在启动 Lua...', 'zh-tw': '正在啟動 Lua...'
	},
	ld_cancel: {
		'en': 'Cancel', 'bg': 'Отказ', 'cs': 'Zrušit', 'da': 'Annullér', 'de': 'Abbrechen', 'el': 'Ακύρωση', 'en-pt': 'Abort', 'es-es': 'Cancelar',
		'et': 'Loobu', 'fi': 'Peruuta', 'fr': 'Annuler', 'he': 'ביטול', 'hr': 'Otkaži', 'hu': 'Mégse', 'it': 'Annulla', 'ja': 'キャンセル', 'ko': '취소',
		'lt': 'Atšaukti', 'nl': 'Annuleren', 'no': 'Avbryt', 'pl': 'Anuluj', 'pt-br': 'Cancelar', 'pt-pt': 'Cancelar', 'ru': 'Отмена', 'sk': 'Zrušiť',
		'sv-se': 'Avbryt', 'th': 'ยกเลิก', 'tr': 'İptal Et', 'uk': 'Скасувати', 'vi': 'Hủy', 'zh-cn': '取消', 'zh-tw': '取消'
	}
};

function vuoT( key )
{
	var m = vuoLocI18n[key] || vuoNavI18n[key];
	if ( !m ) return '';
	var lang = vuoNavLang();
	return m[lang] || m[ lang.split( '-' )[0] ] || m['en'] || '';
}

function vuoLocApply()
{
	var hl = vuoNavLang();
	if ( document.documentElement.lang !== hl ) document.documentElement.lang = hl;
	var els = document.querySelectorAll( '[data-l]' );
	for ( var i = 0; i < els.length; i++ )
	{
		var t = vuoT( els[i].getAttribute( 'data-l' ) );
		if ( t && els[i].textContent !== t ) els[i].textContent = t;
	}

	var se = vuoEl( 'vuo_mp_search' );
	if ( se )
	{
		var pt = vuoT( 'search_tracks' );
		if ( se.placeholder !== pt ) se.placeholder = pt;
	}

	var ss = vuoEl( 'vuo_st_search' );
	if ( ss )
	{
		var sp = vuoT( 'st_search' );
		if ( ss.placeholder !== sp ) ss.placeholder = sp;
	}

	var sb = vuoEl( 'vuo_st_build' );
	if ( sb )
	{
		var bd = vuoBuildDate( VUO_BUILD );
		if ( sb.textContent !== bd ) sb.textContent = bd;
	}

	var sh = vuoEl( 'vuo_st_sndhint' );
	if ( sh )
		sh.innerHTML = vuoT( 'drop_sounds' ).replace( /\b(hover|click|back)\b/g, '<b>$1</b>' ) +
			'<br><b>garrysmod/sound/vuo_sounds/</b><br><span class="vuo-mp-fmt">.mp3 / .ogg / .wav</span>';
	var fh = vuoEl( 'vuo_st_fonthint' );
	if ( fh )
		fh.innerHTML = vuoT( 'drop_fonts' ) + '<br><b>garrysmod/materials/vuo_fonts/</b><br><span class="vuo-mp-fmt">.ttf / .otf</span>';
}

var _vuoLocLang = '';
