const localeNames={tr:'Türkçe',en:'English',de:'Deutsch',fr:'Français',es:'Español',it:'Italiano',ru:'Русский',ja:'日本語',zh:'中文'}
let locale='tr'
try{let code=localStorage.getItem('oz-language');if(Object.hasOwn(localeNames,code))locale=code}catch{}
const words=`Android telefon · tablet|Android phone · tablet|Android-Smartphone · Tablet|Android téléphone · tablette|Android teléfono · tableta|Android telefono · tablet|Android телефон · планшет|Android スマホ · タブレット|安卓手机 · 平板
Hakkında|About|Über uns|À propos|Acerca de|Informazioni|О нас|概要|关于
Gizlilik Politikası|Privacy policy|Datenschutz|Confidentialité|Privacidad|Privacy|Конфиденциальность|プライバシーポリシー|隐私政策
Kullanım Koşulları|Terms of use|Nutzungsbedingungen|Conditions d’utilisation|Condiciones de uso|Termini di utilizzo|Условия использования|利用規約|使用条款
Uygulama Gizliliği|App privacy|App-Datenschutz|Confidentialité de l’application|Privacidad de la app|Privacy dell’app|Конфиденциальность приложения|アプリのプライバシー|应用隐私
Model karşılaştırması|Model comparison|Modellvergleich|Comparaison des modèles|Comparación de modelos|Confronto modelli|Сравнение моделей|モデル比較|型号对比
İlk modeli seç|Select first model|Erstes Modell|Premier modèle|Primer modelo|Primo modello|Первая модель|1台目|第一个型号
İkinci modeli seç|Select second model|Zweites Modell|Deuxième modèle|Segundo modelo|Secondo modello|Вторая модель|2台目|第二个型号
Uygulama Görselleri|App Screenshots|App-Ansichten|Captures d’écran|Capturas|Schermate|Скриншоты|アプリ画面|应用截图
Desteklenen Mikserler|Supported Mixers|Unterstützte Mixer|Consoles compatibles|Mezcladores compatibles|Mixer supportati|Поддерживаемые микшеры|対応ミキサー|支持的调音台
Sıkça Sorulan Sorular|FAQ|Häufige Fragen|FAQ|Preguntas frecuentes|Domande frequenti|Частые вопросы|よくある質問|常见问题
İletişim|Contact|Kontakt|Contact|Contacto|Contatti|Контакты|お問い合わせ|联系我们
Menü|Menu|Menü|Menu|Menú|Menu|Меню|メニュー|菜单
Mikserime nasıl bağlanırım?|How do I connect my mixer?|Wie verbinde ich meinen Mixer?|Comment connecter ma console ?|¿Cómo conecto mi mezclador?|Come collego il mixer?|Как подключить микшер?|ミキサーへの接続方法は？|如何连接调音台？
Cihazını mikserle aynı ağa bağla. Bağlantı ekranında mikserini seç ve mikserin IP adresini gir.|Join the mixer’s network, choose your mixer on the connection screen and enter its IP address.|Verbinde dein Gerät mit dem Netzwerk des Mixers, wähle den Mixer und gib seine IP-Adresse ein.|Rejoignez le réseau de la console, sélectionnez-la et saisissez son adresse IP.|Conéctate a la red del mezclador, selecciónalo e introduce su IP.|Collegati alla rete del mixer, selezionalo e inserisci il suo IP.|Подключитесь к сети микшера, выберите его и введите IP-адрес.|ミキサーと同じネットワークに接続し、接続画面でミキサーを選んでIPアドレスを入力します。|连接调音台所在的网络，选择调音台并输入其 IP 地址。
Mikser olmadan deneyebilir miyim?|Can I try it without a mixer?|Kann ich die App ohne Mixer testen?|Puis-je essayer sans console ?|¿Puedo probar sin mezclador?|Posso provarla senza mixer?|Можно попробовать без микшера?|ミキサーがなくても試せますか？|没有调音台可以试用吗？
Demo modunda fiziksel bir mikser bağlamadan kanal seviyelerini ve EQ ayarlarını deneyebilirsin.|Try channel levels and EQ in demo mode without connecting a mixer.|Teste Kanalpegel und EQ im Demomodus ohne Mixer.|Testez les niveaux et l’égaliseur en mode démo sans console.|Prueba los niveles y el EQ en modo demo sin mezclador.|Prova livelli ed EQ in modalità demo senza mixer.|В деморежиме можно настроить уровни и эквалайзер без микшера.|デモモードでチャンネルレベルやEQを試せます。|演示模式下可试用通道电平和均衡器。
Hangi mikserler destekleniyor?|Which mixers are supported?|Welche Mixer werden unterstützt?|Quelles consoles sont compatibles ?|¿Qué mezcladores son compatibles?|Quali mixer sono supportati?|Какие микшеры поддерживаются?|対応機種は？|支持哪些调音台？
Markanı seç ve serini bul. İki modeli işaretleyerek bağlantı ve kontrol seçeneklerini karşılaştırabilirsin.|Choose a brand and find your series. Select two models to compare connectivity and controls.|Wähle die Marke und zwei Serien, um Anschlüsse und Steuerung zu vergleichen.|Choisissez la marque et cochez deux séries pour comparer les connexions et commandes.|Elige la marca y marca dos series para comparar conexiones y controles.|Scegli la marca e seleziona due serie per confrontare connessioni e controlli.|Выберите бренд и отметьте две серии для сравнения подключения и управления.|ブランドを選び、2シリーズにチェックを入れると接続方法と操作を比較できます。|选择品牌，勾选两个系列以比较连接和控制选项。
Kendi monitör miximi nasıl açarım?|How do I open my monitor mix?|Wie öffne ich meinen Monitormix?|Comment ouvrir mon mix de retour ?|¿Cómo abro mi mezcla de monitores?|Come apro il mio mix monitor?|Как открыть свой мониторный микс?|モニターミックスを開くには？|如何打开个人监听混音？
Mikserin Wi-Fi ağına bağlan ve ses teknisyeninin senin için oluşturduğu QR kodu telefonunla tara.|Join the mixer’s Wi-Fi and scan the QR code from your sound engineer with your phone.|Verbinde dich mit dem WLAN des Mixers und scanne den QR-Code der Tontechnik mit dem Handy.|Rejoignez le Wi-Fi de la console et scannez le code QR fourni par le technicien son.|Conéctate al wifi del mezclador y escanea el QR del técnico de sonido.|Collegati al Wi-Fi del mixer e scansiona il QR del fonico.|Подключитесь к Wi-Fi микшера и отсканируйте QR-код звукорежиссёра.|ミキサーのWi-Fiに接続し、音響担当者のQRコードをスマホで読み取ります。|连接调音台的 Wi-Fi，用手机扫描音响师提供的二维码。
Destek için mikser modelini, cihazını ve uygulama sürümünü e-postana ekle.|For support, include your mixer model, device and app version in your email.|Bitte nenne in deiner E-Mail Mixermodell, Gerät und App-Version.|Indiquez le modèle de console, votre appareil et la version de l’application dans votre e-mail.|Incluye el modelo del mezclador, dispositivo y versión de la app en tu correo.|Indica modello del mixer, dispositivo e versione dell’app nell’email.|Укажите в письме модель микшера, устройство и версию приложения.|メールにミキサーの型番、端末、アプリのバージョンをご記入ください。|请在邮件中注明调音台型号、设备和应用版本。
Yayında|Available|Verfügbar|Disponible|Disponible|Disponibile|Доступно|配信中|已上线
Henüz görsel seçmedin.|No images selected yet.|Noch keine Bilder ausgewählt.|Aucune image sélectionnée.|No hay imágenes seleccionadas.|Nessuna immagine selezionata.|Изображения не выбраны.|画像が選択されていません。|尚未选择图片。
Sonuç bulunamadı.|No results found.|Keine Ergebnisse.|Aucun résultat.|Sin resultados.|Nessun risultato.|Ничего не найдено.|該当なし。|没有结果。
Filtreleri sıfırla|Reset filters|Filter zurücksetzen|Réinitialiser les filtres|Restablecer filtros|Azzera filtri|Сбросить фильтры|フィルターをリセット|重置筛选
Uygulamayı indir|Get the app|App laden|Télécharger|Descargar app|Scarica l’app|Скачать приложение|ダウンロード|下载应用
Mikserleri incele|Explore mixers|Mischpulte ansehen|Voir les consoles|Ver mezcladores|Esplora i mixer|Смотреть микшеры|ミキサーを見る|浏览调音台
Ana Sayfa|Home|Start|Accueil|Inicio|Home|Главная|ホーム|首页
Kütüphane|Library|Bibliothek|Bibliothèque|Biblioteca|Libreria|Библиотека|ライブラリ|素材库
Mikserler|Mixers|Mischpulte|Consoles|Mezcladores|Mixer|Микшеры|ミキサー|调音台
Seçilenler|Selected|Auswahl|Sélection|Selección|Selezione|Выбрано|選択中|已选
Kılavuz|Guide|Anleitung|Guide|Guía|Guida|Руководство|ガイド|指南
Müziği|Control your music|Steuere deine Musik|Pilotez votre musique|Controla tu música|Controlla la musica|Управляй музыкой|どこからでも|随时随地
her yerden yönet.|from anywhere.|von überall.|où que vous soyez.|desde cualquier lugar.|ovunque.|из любой точки.|音楽をコントロール。|掌控音乐。
Telefonunu veya tabletini dijital mikserinle aynı ağa bağla. Salonda dolaşırken dinleyicinin duyduğu sesi ayarla, sahnede kendi monitör mixini hazırla.|Connect your phone or tablet to the same network as your digital mixer. Adjust the sound from the audience’s seats or set up your monitor mix on stage.|Verbinde dein Smartphone oder Tablet mit dem Netzwerk deines Digitalpults. Mische direkt im Publikum oder erstelle deinen Monitormix auf der Bühne.|Connectez votre téléphone ou tablette au réseau de la console. Réglez le son depuis la salle ou préparez vos retours sur scène.|Conecta tu móvil o tableta a la misma red que el mezclador. Ajusta el sonido desde el público o prepara tu mezcla de monitores en el escenario.|Collega il telefono o il tablet alla rete del mixer. Regola il suono dalla sala o prepara il mix monitor sul palco.|Подключи телефон или планшет к сети микшера. Настрой звук из зала или создай мониторный микс на сцене.|スマートフォンやタブレットをミキサーと同じネットワークに接続。客席で音を調整したり、ステージでモニターミックスを作成したりできます。|将手机或平板连接到调音台所在的网络。在观众席调整声音，或在舞台上设置个人监听混音。
Tanıtımları izle|Watch videos|Videos ansehen|Voir les vidéos|Ver vídeos|Guarda i video|Смотреть видео|動画を見る|观看视频
Kılavuzu aç|Open guide|Anleitung öffnen|Ouvrir le guide|Abrir guía|Apri guida|Открыть руководство|ガイドを開く|打开指南
OzMix Control ile neler yapabilirsin?|What can you do with OzMix Control?|Was kann OzMix Control?|Que faire avec OzMix Control ?|¿Qué puedes hacer con OzMix Control?|Cosa puoi fare con OzMix Control?|Что умеет OzMix Control?|OzMix Control でできること|OzMix Control 有哪些功能？
Kanal ve EQ ayarları|Channels and EQ|Kanäle und EQ|Canaux et égalisation|Canales y EQ|Canali ed EQ|Каналы и эквалайзер|チャンネルとEQ|通道与均衡器
Ses seviyelerini dengele, kanalları tek tek dinle ve EQ eğrisi üzerinden frekansları ayarla.|Balance levels, solo channels and shape the EQ curve.|Passe Pegel an, höre einzelne Kanäle ab und forme die EQ-Kurve.|Ajustez les niveaux, écoutez chaque canal en solo et modifiez la courbe d’égalisation.|Equilibra niveles, escucha canales en solo y ajusta la curva de EQ.|Bilancia i livelli, ascolta i singoli canali e regola la curva EQ.|Настраивай уровни, слушай каналы по отдельности и меняй кривую эквалайзера.|レベルを調整し、チャンネルをソロで聴きながらEQカーブを編集できます。|平衡电平，独听各通道并调整均衡曲线。
Kişisel monitör mixi|Personal monitor mix|Eigener Monitormix|Mix de retour personnel|Mezcla de monitor personal|Mix monitor personale|Личный мониторный микс|個人モニターミックス|个人监听混音
Vokali veya enstrümanını kendi kulaklığında öne çıkar. Ana mixin dengesi aynı kalsın.|Bring up your voice or instrument in your headphones without changing the main mix.|Hebe Gesang oder Instrument im Kopfhörer an, ohne den Hauptmix zu ändern.|Mettez votre voix ou instrument en avant au casque sans modifier le mix principal.|Destaca tu voz o instrumento en los auriculares sin alterar la mezcla principal.|Alza la voce o lo strumento in cuffia senza cambiare il mix principale.|Усиль голос или инструмент в наушниках, сохранив основной микс.|メインミックスを変えずに、ヘッドホンで声や楽器を際立たせます。|在耳机中突出人声或乐器，不改变主混音。
Efekt kontrolü|Effects control|Effektsteuerung|Contrôle des effets|Control de efectos|Controllo effetti|Управление эффектами|エフェクト操作|效果控制
Kanallardan efektlere giden sinyali ayarla. Desteklenen mikserlerde reverb ve delay parametrelerini değiştir.|Adjust effects sends and edit reverb and delay on compatible mixers.|Regle Effektsends und bei kompatiblen Pulten auch Hall und Delay.|Réglez les envois d’effets et, sur les consoles compatibles, la réverbération et le délai.|Ajusta los envíos de efectos y, en modelos compatibles, la reverberación y el retardo.|Regola le mandate effetti e, sui mixer compatibili, riverbero e delay.|Настраивай посылы эффектов, а на совместимых моделях — реверберацию и задержку.|エフェクトセンドを調整し、対応機種ではリバーブやディレイを編集できます。|调整效果发送量，在兼容机型上调节混响与延迟。
Şarkı listesi|Setlist|Setliste|Liste de morceaux|Repertorio|Scaletta|Сет-лист|セットリスト|曲目单
Konser sırasını önceden hazırla. Sahnede sıradaki parçayı, temposunu ve notlarını takip et.|Plan your set and see the next song, tempo and notes on stage.|Plane die Reihenfolge und sieh auf der Bühne den nächsten Song, Tempo und Notizen.|Préparez votre programme et suivez le prochain morceau, le tempo et les notes sur scène.|Prepara el repertorio y consulta la próxima canción, el tempo y las notas en el escenario.|Prepara la scaletta e segui il prossimo brano, il tempo e le note sul palco.|Подготовь программу и следи за следующей песней, темпом и заметками на сцене.|曲順を準備し、ステージで次の曲やテンポ、メモを確認できます。|提前编排曲目，在舞台上查看下一首歌、速度和备注。
Kullanılabilen özellikler mikser modeline göre değişir. Ayrıntılar için|Features vary by mixer model.|Funktionen variieren je nach Modell.|Les fonctions varient selon la console.|Las funciones varían según el modelo.|Le funzioni variano in base al modello.|Функции зависят от модели.|機種により機能が異なります。|可用功能因型号而异。
kullanım kılavuzuna göz at.|Read the guide.|Zur Anleitung.|Consultez le guide.|Consulta la guía.|Leggi la guida.|Открыть руководство.|ガイドを見る|查看指南
Görsel Kütüphanesi|Image Library|Bildbibliothek|Bibliothèque d’images|Biblioteca de imágenes|Libreria immagini|Библиотека изображений|画像ライブラリ|图片库
Mikser Kataloğu|Mixer Catalog|Mischpultkatalog|Catalogue des consoles|Catálogo de mezcladores|Catalogo mixer|Каталог микшеров|ミキサーカタログ|调音台目录
Seçilen Görseller|Selected Images|Ausgewählte Bilder|Images sélectionnées|Imágenes seleccionadas|Immagini selezionate|Выбранные изображения|選択した画像|已选图片
Kullanım Kılavuzu|User Guide|Bedienungsanleitung|Guide d’utilisation|Guía de uso|Guida all’uso|Руководство пользователя|使い方ガイド|使用指南
OzMix Control kılavuzunu istediğin dilde aç veya indir.|Open or download the guide in your language.|Anleitung in deiner Sprache öffnen oder herunterladen.|Ouvrez ou téléchargez le guide dans votre langue.|Abre o descarga la guía en tu idioma.|Apri o scarica la guida nella tua lingua.|Открой или скачай руководство на своём языке.|言語を選んでガイドを開くかダウンロードできます。|选择语言，打开或下载指南。
Ekranları farklı cihazlarda incele ve görsel paketini oluştur.|Explore screens across devices and build your image pack.|Vergleiche Geräteansichten und erstelle dein Bildpaket.|Explorez les écrans et créez votre pack d’images.|Explora las pantallas y crea tu paquete de imágenes.|Esplora le schermate e crea il pacchetto immagini.|Изучи экраны и собери пакет изображений.|各端末の画面を確認して画像をまとめます。|查看不同设备的界面并打包图片。
Bağlantı ve kontrol seçeneklerini model bazında karşılaştır.|Compare connectivity and controls across models.|Vergleiche Verbindung und Steuerung nach Serie.|Comparez les connexions et commandes par série.|Compara conexiones y controles por serie.|Confronta connessioni e controlli per serie.|Сравни подключение и управление по сериям.|シリーズごとの接続と操作を比較します。|按系列比较连接与控制选项。
Karşılaştırmak veya dışa aktarmak istediğin görselleri incele.|Review images for comparison or export.|Bilder zum Vergleich oder Export prüfen.|Vérifiez les images à comparer ou exporter.|Revisa las imágenes para comparar o exportar.|Controlla le immagini da confrontare o esportare.|Проверь изображения для сравнения или экспорта.|比較または書き出す画像を確認します。|查看要比较或导出的图片。
Görsel yükle|Upload image|Bild hochladen|Ajouter une image|Subir imagen|Carica immagine|Загрузить фото|画像を追加|上传图片
Dışa aktar|Export|Export|Exporter|Exportar|Esporta|Экспорт|書き出す|导出
PDF’yi aç|Open PDF|PDF öffnen|Ouvrir le PDF|Abrir PDF|Apri PDF|Открыть PDF|PDFを開く|打开 PDF
İndir|Download|Download|Télécharger|Descargar|Scarica|Скачать|ダウンロード|下载
sayfa|pages|Seiten|pages|páginas|pagine|стр.|ページ|页
Görsel ara…|Search images…|Bilder suchen…|Rechercher une image…|Buscar imágenes…|Cerca immagini…|Поиск изображений…|画像を検索…|搜索图片…
Marka, seri veya görsel ara…|Search brand, series or image…|Marke, Serie oder Bild…|Marque, série ou image…|Marca, serie o imagen…|Marca, serie o immagine…|Марка, серия или фото…|ブランド・シリーズ・画像を検索…|搜索品牌、系列或图片…
Tüm markalar|All brands|Alle Marken|Toutes les marques|Todas las marcas|Tutti i marchi|Все марки|全ブランド|全部品牌
Tüm seriler ve modeller|All series and models|Alle Serien und Modelle|Séries et modèles|Series y modelos|Serie e modelli|Все серии и модели|全シリーズ・機種|全部系列和型号
Kullanım alanı|Usage|Einsatzbereich|Utilisation|Uso|Utilizzo|Назначение|用途|用途
Mikser seçimi|Mixer selection|Pultauswahl|Choix de console|Selección de mezclador|Scelta mixer|Выбор микшера|ミキサー選択|选择调音台
Telefon|Phone|Telefon|Téléphone|Teléfono|Telefono|Телефон|スマートフォン|手机
Tablet|Tablet|Tablet|Tablette|Tableta|Tablet|Планшет|タブレット|平板
Simge|Icon|Symbol|Icône|Icono|Icona|Значок|アイコン|图标
Tanıtım|Promo|Promo|Présentation|Promoción|Presentazione|Презентация|紹介|介绍
Mikser|Mixer|Mischpult|Console|Mezclador|Mixer|Микшер|ミキサー|调音台
Kanal EQ|Channel EQ|Kanal-EQ|EQ du canal|EQ de canal|EQ canale|Эквалайзер канала|チャンネルEQ|通道均衡
Kişisel mix|Personal mix|Eigener Mix|Mix personnel|Mezcla personal|Mix personale|Личный микс|個人ミックス|个人混音
Gain asistanı|Gain assistant|Gain-Assistent|Assistant de gain|Asistente de ganancia|Assistente gain|Помощник усиления|ゲイン調整|增益助手
Tümünü seç|Select all|Alle auswählen|Tout sélectionner|Seleccionar todo|Seleziona tutto|Выбрать всё|すべて選択|全选
Tümü|All|Alle|Tout|Todos|Tutti|Все|すべて|全部
Konsol|Console|Konsole|Console|Consola|Console|Консоль|コンソール|控制台
Görselleri karşılaştır|Compare images|Bilder vergleichen|Comparer les images|Comparar imágenes|Confronta immagini|Сравнить фото|画像を比較|比较图片
Karşılaştır|Compare|Vergleichen|Comparer|Comparar|Confronta|Сравнить|比較|比较
Seri karşılaştırması|Series comparison|Serienvergleich|Comparaison des séries|Comparación de series|Confronto serie|Сравнение серий|シリーズ比較|系列对比
Model ve seri|Model and series|Modell und Serie|Modèle et série|Modelo y serie|Modello e serie|Модель и серия|機種とシリーズ|型号与系列
Bağlantı|Connection|Verbindung|Connexion|Conexión|Connessione|Подключение|接続|连接
Kontroller|Controls|Steuerung|Commandes|Controles|Controlli|Управление|操作|控制
Ek bilgi|Details|Details|Détails|Detalles|Dettagli|Подробности|詳細|详情
Kullanım notu|Usage note|Hinweis|Remarque|Nota de uso|Nota d’uso|Примечание|使用上の注意|使用提示
İlk seriyi seç|Select first series|Erste Serie wählen|Première série|Primera serie|Prima serie|Первая серия|最初のシリーズ|选择第一系列
İkinci seriyi seç|Select second series|Zweite Serie wählen|Deuxième série|Segunda serie|Seconda serie|Вторая серия|次のシリーズ|选择第二系列
ZIP’e ekle|Add to ZIP|Zum ZIP|Ajouter au ZIP|Añadir al ZIP|Aggiungi a ZIP|В ZIP|ZIPに追加|加入 ZIP
Seçildi|Selected|Ausgewählt|Sélectionné|Seleccionado|Selezionato|Выбрано|選択済み|已选
Seçimi kaldır|Deselect|Abwählen|Désélectionner|Deseleccionar|Deseleziona|Снять выбор|選択解除|取消选择
İki görseli seç|Select both|Beide auswählen|Sélectionner les deux|Seleccionar ambas|Seleziona entrambe|Выбрать оба|両方選択|选择两张
Görseli seç|Select image|Bild wählen|Choisir l’image|Elegir imagen|Scegli immagine|Выбрать фото|画像を選択|选择图片
Seç|Select|Auswählen|Sélectionner|Seleccionar|Seleziona|Выбрать|選択|选择
Düzenle|Edit|Bearbeiten|Modifier|Editar|Modifica|Изменить|編集|编辑
Kaydet|Save|Speichern|Enregistrer|Guardar|Salva|Сохранить|保存|保存
Kapat|Close|Schließen|Fermer|Cerrar|Chiudi|Закрыть|閉じる|关闭
Temizle|Clear|Leeren|Effacer|Borrar|Svuota|Очистить|クリア|清空
Henüz seçim yapmadın.|Nothing selected yet.|Noch keine Auswahl.|Aucune sélection.|Sin selección.|Nessuna selezione.|Ничего не выбрано.|未選択です。|尚未选择。
Eşleşen görsel yok.|No matches.|Keine Treffer.|Aucun résultat.|Sin resultados.|Nessun risultato.|Нет результатов.|該当なし。|没有匹配项。
Kütüphaneye dön|Back to library|Zur Bibliothek|Bibliothèque|Volver a la biblioteca|Torna alla libreria|В библиотеку|ライブラリへ|返回素材库
Görseli düzenle|Edit image|Bild bearbeiten|Modifier l’image|Editar imagen|Modifica immagine|Изменить фото|画像を編集|编辑图片
Dosya|File|Datei|Fichier|Archivo|File|Файл|ファイル|文件
(değiştirmek için seç)|(select to replace)|(zum Ersetzen wählen)|(remplacer)|(para reemplazar)|(per sostituire)|(для замены)|(差し替え)|(选择替换)
Görsel adı|Image name|Bildname|Nom de l’image|Nombre de imagen|Nome immagine|Название|画像名|图片名称
Marka|Brand|Marke|Marque|Marca|Marchio|Марка|ブランド|品牌
Seri|Series|Serie|Série|Serie|Serie|Серия|シリーズ|系列
Genel|General|Allgemein|Général|General|Generale|Общее|一般|通用
Değişiklikler bu tarayıcıda saklanır.|Changes are saved in this browser.|Änderungen bleiben in diesem Browser.|Modifications enregistrées dans ce navigateur.|Los cambios se guardan en este navegador.|Modifiche salvate in questo browser.|Изменения сохраняются в этом браузере.|変更はこのブラウザに保存されます。|更改保存在此浏览器中。
Görsel kaynağı|Image source|Bildquelle|Source de l’image|Fuente de imagen|Fonte immagine|Источник фото|画像の出典|图片来源
ZIP paketi|ZIP archive|ZIP-Archiv|Archive ZIP|Archivo ZIP|Archivio ZIP|ZIP-архив|ZIPファイル|ZIP 压缩包
Paketi indir|Download pack|Paket laden|Télécharger|Descargar paquete|Scarica pacchetto|Скачать пакет|パックをダウンロード|下载压缩包
Tanıtım videoları|Promo videos|Produktvideos|Vidéos|Vídeos|Video|Видеоролики|紹介動画|介绍视频
Kısa tanıtım|Short promo|Kurzvorstellung|Présentation courte|Presentación breve|Presentazione breve|Краткий обзор|ショート紹介|简短介绍
Kullanım rehberi|User guide|Anleitung|Guide d’utilisation|Guía de uso|Guida all’uso|Руководство|使い方ガイド|使用指南
Monitör send|Monitor sends|Monitor-Sends|Envois retours|Envíos a monitores|Mandate monitor|Посылы на мониторы|モニター送り|监听发送
Monitör FX|Monitor FX|Monitor-FX|Effets retours|FX en monitores|FX monitor|Эффекты в мониторах|モニターFX|监听效果
Görünüm|Appearance|Darstellung|Apparence|Apariencia|Aspetto|Внешний вид|表示|外观
Hızlı monitör gönderimi|Quick monitor sends|Schnelle Monitor-Sends|Envois retours rapides|Envíos rápidos a monitores|Mandate monitor rapide|Быстрые посылы на мониторы|すばやいモニター送り|快速监听发送
Sağdaki panelden bir monitöre dokun, faderlar o müzisyenin mixine dönüşsün. Kanal susturulmuşsa ayrıca uyarı görürsün.|Tap a monitor on the side panel and the faders become that musician's mix. A muted channel is flagged so you never miss it.|Tippe im Seitenpanel auf einen Monitor, und die Fader zeigen den Mix dieses Musikers. Stummgeschaltete Kanäle werden markiert.|Touchez un retour dans le panneau latéral : les faders deviennent le mix de ce musicien. Un canal coupé est signalé.|Toca un monitor en el panel lateral y los faders pasan a ser la mezcla de ese músico. Un canal silenciado se marca.|Tocca un monitor nel pannello laterale e i fader diventano il mix di quel musicista. Un canale muto viene segnalato.|Нажмите монитор на боковой панели, и фейдеры покажут микс этого музыканта. Заглушённый канал помечается.|サイドパネルでモニターをタップすると、フェーダーがその奏者のミックスになります。ミュート中のチャンネルは表示で分かります。|在侧边面板点按一个监听，推子即切换为该乐手的混音。被静音的通道会有提示。
Monitöre efekt|Effects in monitors|Effekte im Monitor|Effets dans les retours|Efectos en monitores|Effetti nei monitor|Эффекты в мониторах|モニターへのエフェクト|监听中的效果
Her müzisyenin kulaklığına ne kadar reverb ve delay gideceğini tek ekrandan ayarla. Dış ses etkilenmez.|Set how much reverb and delay goes into each musician's ears from one screen. The front-of-house mix stays the same.|Lege auf einem Bildschirm fest, wie viel Hall und Delay jeder Musiker hört. Der Saal-Mix bleibt unverändert.|Réglez sur un seul écran la quantité de réverb et de delay envoyée à chaque musicien. La façade ne change pas.|Ajusta desde una pantalla cuánta reverb y delay llega a cada músico. La mezcla de sala no cambia.|Regola da un'unica schermata quanto riverbero e delay arriva a ogni musicista. Il mix di sala non cambia.|Настройте на одном экране, сколько реверберации и дилея получает каждый музыкант. Зальный микс не меняется.|各奏者のイヤモニに送るリバーブとディレイの量を1画面で調整。客席側のミックスは変わりません。|在一个界面中设置每位乐手耳机里的混响和延迟量，主扩混音不受影响。
Preamp gain değiştiğinde faderlar ve monitör gönderimleri otomatik dengelenir. Kimsenin mixi bozulmaz.|Change a preamp gain and the faders and monitor sends follow automatically, so nobody's mix jumps.|Ändert sich der Preamp-Gain, gleichen sich Fader und Monitor-Sends automatisch an. Kein Mix springt.|Modifiez un gain de préampli : faders et envois retours suivent automatiquement, aucun mix ne saute.|Cambia la ganancia del previo y los faders y envíos a monitores se ajustan solos; ninguna mezcla salta.|Cambia il gain del preamp e fader e mandate monitor si adeguano da soli: nessun mix salta.|Меняете усиление предусилителя, а фейдеры и посылы на мониторы подстраиваются сами — ничей микс не скачет.|プリアンプのゲインを変えても、フェーダーとモニター送りが自動で追従し、誰のミックスも崩れません。|调整话放增益时，推子和监听发送自动跟随，谁的混音都不会跳变。
Kişiselleştirme|Personalisation|Personalisierung|Personnalisation|Personalización|Personalizzazione|Персонализация|カスタマイズ|个性化
Temayı, vurgu rengini ve kanal genişliğini kendine göre ayarla. Sahnede en rahat okuduğun görünümü seç.|Choose the theme, accent colour and channel width. Pick the look you read most easily on stage.|Wähle Design, Akzentfarbe und Kanalbreite – so, wie du es auf der Bühne am besten lesen kannst.|Choisissez le thème, la couleur d'accent et la largeur des tranches, pour la vue la plus lisible sur scène.|Elige el tema, el color de acento y el ancho de canal: la vista que mejor lees en el escenario.|Scegli tema, colore d'accento e larghezza dei canali: la vista più leggibile sul palco.|Выберите тему, акцентный цвет и ширину каналов — вид, который удобнее всего читать на сцене.|テーマ、アクセントカラー、チャンネル幅を選んで、ステージで一番見やすい表示に。|选择主题、强调色和通道宽度，挑一个在舞台上最易读的外观。
Huawei telefon · tablet|Huawei phone · tablet|Huawei Smartphone · Tablet|Huawei téléphone · tablette|Huawei teléfono · tableta|Huawei telefono · tablet|Huawei телефон · планшет|Huawei スマホ · タブレット|华为手机 · 平板
Sessiz demo|Silent demo|Demo ohne Ton|Démo muette|Demo sin sonido|Demo senza audio|Демо без звука|無音デモ|无声演示
görsel|images|Bilder|images|imágenes|immagini|изобр.|画像|张图片
kart|cards|Karten|cartes|fichas|schede|карточек|件|项
Izgara|Grid|Raster|Grille|Cuadrícula|Griglia|Сетка|グリッド|网格
Liste|List|Liste|Liste|Lista|Lista|Список|リスト|列表
Büyüt|Enlarge|Vergrößern|Agrandir|Ampliar|Ingrandisci|Увеличить|拡大|放大
Kanal seviyelerini ve ana çıkışı aynı ekranda izle.|Monitor channels and main output together.|Kanäle und Hauptausgang im Blick.|Suivez les canaux et la sortie principale.|Supervisa canales y salida principal.|Monitora canali e uscita principale.|Следи за каналами и главным выходом.|チャンネルとメイン出力を同時に確認。|同时监看通道和主输出。
Vokalden bas gitara, her kanalın frekans dengesini ayarla.|Shape the tone of each channel.|Klang pro Kanal anpassen.|Réglez le timbre de chaque canal.|Ajusta el tono de cada canal.|Regola il timbro di ogni canale.|Настрой тембр каждого канала.|各チャンネルの音色を調整。|调整各通道的音色。
Sahnede kendi kulaklık mixini oluştur.|Build your own headphone mix on stage.|Eigenen Kopfhörermix auf der Bühne erstellen.|Créez votre mix au casque sur scène.|Crea tu mezcla de auriculares en el escenario.|Crea il tuo mix in cuffia sul palco.|Создай свой микс в наушниках на сцене.|ステージで自分のモニターミックスを作成。|在舞台上创建个人耳机混音。
Reverb, delay ve kompresör ayarlarını tek panelden yönet.|Control reverb, delay and compression together.|Hall, Delay und Kompression zentral steuern.|Gérez réverbération, délai et compression.|Controla reverberación, retardo y compresión.|Gestisci riverbero, delay e compressione.|Управляй реверберацией, задержкой и компрессией.|リバーブ、ディレイ、コンプレッサーを一括操作。|集中控制混响、延迟和压缩。
Sıradaki şarkıyı, tempoyu ve sahne notlarını takip et.|See the next song, tempo and notes.|Nächsten Song, Tempo und Notizen sehen.|Suivez le prochain morceau, le tempo et les notes.|Consulta la próxima canción, el tempo y las notas.|Segui il prossimo brano, il tempo e le note.|Следи за песнями, темпом и заметками.|次の曲、テンポ、メモを確認。|查看下一首曲目、速度和备注。
Ölçülen giriş seviyeleriyle önerilen kazanç değerlerini karşılaştır.|Compare input levels with suggested gain.|Eingangspegel mit Gain-Vorschlägen vergleichen.|Comparez les niveaux et le gain proposé.|Compara niveles y ganancia sugerida.|Confronta livelli e gain consigliato.|Сравни уровни и рекомендуемое усиление.|入力レベルと推奨ゲインを比較。|比较输入电平和建议增益。
Sahne çağırma ve kaydetme|Recall and save scenes|Szenen laden und speichern|Rappel et sauvegarde de scènes|Cargar y guardar escenas|Richiama e salva scene|Загрузка и сохранение сцен|シーン呼び出し・保存|调用和保存场景
Sahne çağırma|Scene recall|Szenenabruf|Rappel de scène|Cargar escenas|Richiamo scene|Загрузка сцен|シーン呼び出し|调用场景
Efekt türü ve parametreleri mikserden ayarlanır.|Set effect types and parameters on the mixer.|Effekte am Pult einstellen.|Réglez les effets sur la console.|Configura los efectos en el mezclador.|Regola gli effetti sul mixer.|Настраивай эффекты на микшере.|エフェクトは本体で設定。|在调音台上设置效果类型和参数。
Seviye göstergeleri ve sahne kaydı sunulmaz.|No meters or scene saving.|Keine Pegelanzeige oder Szenenspeicherung.|Pas de vu-mètres ni de sauvegarde de scènes.|Sin medidores ni guardado de escenas.|Niente indicatori di livello o salvataggio scene.|Нет индикаторов уровня и сохранения сцен.|メーター表示・シーン保存なし。|不支持电平表和场景保存。
Sahneler ve projeler gösterilmez|Scenes and projects are hidden|Szenen und Projekte ausgeblendet|Scènes et projets masqués|Escenas y proyectos ocultos|Scene e progetti nascosti|Сцены и проекты скрыты|シーンとプロジェクトは非表示|不显示场景和项目
EQ ve dinamik ayarları yüzde olarak gösterilir.|EQ and dynamics appear as percentages.|EQ und Dynamik in Prozent.|EQ et dynamique en pourcentage.|EQ y dinámica en porcentajes.|EQ e dinamica in percentuale.|Эквалайзер и динамика в процентах.|EQとダイナミクスは％表示。|均衡和动态参数以百分比显示。
Otomatik keşif veya IP adresi|Auto discovery or IP address|Automatisch oder IP-Adresse|Détection auto ou adresse IP|Detección automática o IP|Rilevamento automatico o IP|Автопоиск или IP-адрес|自動検出またはIPアドレス|自动发现或 IP 地址
Matrix sekmesinden çıkış mixlerini düzenle.|Edit outputs in Matrix.|Ausgänge unter Matrix bearbeiten.|Réglez les sorties dans Matrix.|Edita salidas en Matrix.|Modifica le uscite in Matrix.|Настрой выходы в Matrix.|Matrixで出力を調整。|在 Matrix 中调整输出。
Monitör mixini ayarlamak için Main LR menüsünden bir bus seç.|Choose a monitor bus in Main LR.|Monitorbus unter Main LR wählen.|Choisissez un bus de retour dans Main LR.|Elige un bus de monitor en Main LR.|Seleziona un bus monitor in Main LR.|Выбери шину монитора в Main LR.|Main LRでモニターバスを選択。|在 Main LR 中选择监听总线。
Kartların sol üst köşesinden en az iki görsel seç.|Select at least two images.|Mindestens zwei Bilder wählen.|Sélectionnez au moins deux images.|Selecciona al menos dos imágenes.|Seleziona almeno due immagini.|Выбери минимум два изображения.|画像を2つ以上選択。|请至少选择两张图片。
Hangi seriyi değiştirelim?|Which series should be replaced?|Welche Serie ersetzen?|Quelle série remplacer ?|¿Qué serie reemplazar?|Quale serie sostituire?|Какую серию заменить?|どちらを変更しますか？|替换哪个系列？
Kaynak|Source|Quelle|Source|Fuente|Fonte|Источник|出典|来源
Arka plan videosunu duraklat|Pause video|Video anhalten|Pause vidéo|Pausar vídeo|Pausa video|Пауза|動画を一時停止|暂停视频
Arka plan videosunu oynat|Play video|Video starten|Lire la vidéo|Reproducir vídeo|Riproduci video|Воспроизвести|動画を再生|播放视频
Geçerli bir PNG, JPEG veya WebP seç.|Choose a valid PNG, JPEG or WebP.|Gültiges PNG, JPEG oder WebP wählen.|Choisissez un PNG, JPEG ou WebP valide.|Elige un PNG, JPEG o WebP válido.|Seleziona un PNG, JPEG o WebP valido.|Выбери файл PNG, JPEG или WebP.|PNG、JPEG、WebPを選択してください。|请选择有效的 PNG、JPEG 或 WebP。
Paket oluşturulamadı.|Could not create archive.|Archiv konnte nicht erstellt werden.|Création de l’archive impossible.|Error al crear el archivo.|Impossibile creare l’archivio.|Не удалось создать архив.|作成できませんでした。|打包失败。
Önce görsel yükle veya kütüphaneden seçim yap.|Upload or select an image first.|Zuerst ein Bild laden oder wählen.|Ajoutez ou choisissez une image.|Sube o elige una imagen.|Carica o scegli un’immagine.|Загрузи или выбери изображение.|先に画像を選択してください。|请先上传或选择图片。
Yalnızca bu oturumda saklanacak.|Saved for this session only.|Nur für diese Sitzung gespeichert.|Enregistré pour cette session uniquement.|Solo para esta sesión.|Solo per questa sessione.|Только для этого сеанса.|このセッションのみ保存。|仅在本次会话中保存。
Kalıcı kayıt başarısız. Paketi indir.|Could not save. Download the pack.|Speichern fehlgeschlagen. Paket herunterladen.|Échec de sauvegarde. Téléchargez le pack.|Error al guardar. Descarga el paquete.|Salvataggio fallito. Scarica il pacchetto.|Ошибка сохранения. Скачай пакет.|保存できません。ダウンロードしてください。|保存失败，请下载压缩包。
Cihazına uygun mağazayı seç.|Choose the store for your device.|Wähle den Store für dein Gerät.|Choisissez la boutique de votre appareil.|Elige la tienda para tu dispositivo.|Scegli lo store per il tuo dispositivo.|Выбери магазин для своего устройства.|端末に合うストアを選択。|选择适合设备的应用商店。
Yakında|Coming soon|Demnächst|Bientôt|Próximamente|In arrivo|Скоро|近日公開|即将上线
Mağazada aç ↗|Open in store ↗|Im Store öffnen ↗|Voir en boutique ↗|Ver en la tienda ↗|Apri nello store ↗|Открыть в магазине ↗|ストアで開く ↗|在商店打开 ↗
Dil|Language|Sprache|Langue|Idioma|Lingua|Язык|言語|语言`.split('\n').map(x=>x.split('|'))
const table=new Map(words.map(row=>[row[0],row]))
function tx(t){
 if(locale==='tr')return t
 const col=Object.keys(localeNames).indexOf(locale)
 if(t.includes(' ile değiştirmek istediğin seriyi seç.'))return '→ '+t.split(' ile değiştirmek')[0]
 if(t.includes('manifest.json ve'))return t.match(/\d+/)[0]+' '+tx('görsel')+' · manifest.json · CLAUDE.md'
 if(t.startsWith('assets /'))return t.includes('control')?'assets / control / '+tx('Kullanım alanı')+' / '+tx('Dosya'):'assets / '+[tx('Marka'),tx('Seri'),tx('Kullanım alanı'),tx('Dosya')].join(' / ')
 if(table.has(t))return table.get(t)[col]||t
 if(t==='TELEFON'||t==='TABLET')return tx(t==='TELEFON'?'Telefon':'Tablet').toUpperCase()
 return t.replace(/TELEFON|TABLET|Kılavuzu aç|PDF’yi aç|İndir|sayfa|Kılavuz|Telefon|Tablet|Tümü(?!nü)|Konsol|Seçimi kaldır|Görseli seç|Görsel kaynağı|Sessiz demo|Temizle|Karşılaştır(?!mak)|Kaynak|görsel\b|Dosya|\(değiştirmek için seç\)/gu,k=>table.get(k)?.[col]||k)
 .replace('kullanım kılavuzu',tx('Kullanım Kılavuzu')).replace('demo modu','demo').replace('DM3 ve DM7','DM3 / DM7').replace('4 bant EQ','4-band EQ').replace('kompresör','compressor').replace('40 kanal','40 ch').replace('kanal adları','CH names').replace('FX gönderimleri','FX sends').replace('Kanal, bus ve monitör gönderimleri','CH / Bus / Monitor sends').replace('Kanal, bus, DCA ve matrix','CH / Bus / DCA / Matrix').replace('128 snapshot çağırma','128 snapshots').replace('MIDI fader ayarını Linear Taper olarak seç.','MIDI fader → Linear Taper').replace(/Analog giriş eşlemesi (.*) olarak varsayılır\./,'Analog IN → CH $1').replace(/ ve (?=DCA|CUE|4-band|mute|compressor)/g,' / ')
}
function localize(){
 const selEl=document.getElementById('language')
 const trigger=document.getElementById('languages')
 for(const [k,v] of Object.entries(localeNames)){
 const b=document.createElement('button')
 b.lang=k;b.type='button';b.textContent=v
 b.onclick=()=>{locale=k;try{localStorage.setItem('oz-language',k)}catch{}showList(false);draw();refresh();trigger.focus()}
 document.getElementById('languageList').append(b)
 }
 const picker=trigger.parentElement
 function showList(open){
   selEl.hidden=!open
   trigger.setAttribute('aria-expanded',String(open))
   if(open){
     selEl.style.maxHeight=Math.max(90,window.innerHeight-trigger.getBoundingClientRect().bottom-20)+'px'
     const current=selEl.querySelector('[aria-pressed="true"]')
     current.focus({preventScroll:true})
     selEl.scrollTop=Math.max(0,current.offsetTop-selEl.clientHeight+current.offsetHeight+8)
   }
 }
 trigger.onclick=()=>showList(selEl.hidden)
 document.addEventListener('pointerdown',e=>{if(!picker.contains(e.target))showList(false)})
 document.addEventListener('focusin',e=>{if(!picker.contains(e.target))showList(false)})
 picker.onkeydown=e=>{
   if(e.key==='Escape'){showList(false);trigger.focus()}
   if(['ArrowDown','ArrowUp'].includes(e.key)){
     e.preventDefault()
     if(selEl.hidden)return showList(true)
     const items=[...selEl.querySelectorAll('button')]
     items[(items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus()
   }
 }
 window.addEventListener('resize',()=>{if(!selEl.hidden)showList(false)})
 const saved=new WeakMap()
 function swap(el,key,raw,set){
 const memo=saved.get(el)||{}
 const base=memo[key]?.result===raw?memo[key].base:raw
 const result=base.replace(/^(\s*)([\s\S]*?)(\s*)$/,(_,a,b,c)=>a+tx(b)+c)
 memo[key]={base,result};saved.set(el,memo)
 if(result!==raw)set(result)
 }
 const obs=new MutationObserver(refresh)
 function refresh(){
 obs.disconnect()
 document.documentElement.lang=locale
 for(const b of selEl.querySelectorAll('#languageList button'))b.setAttribute('aria-pressed',String(b.lang===locale))
 document.querySelector('#langBadge').textContent=locale.toUpperCase()
 document.title=tab===4&&locale==='tr'?'OzMix Control | Dijital Mikser Kontrolü':'OzMix Control · '+tx(pageNames[tab])
 for(let option of document.querySelectorAll('option:not([value])'))option.value=option.textContent
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
 while(walk.nextNode()){
 const node=walk.currentNode
 if(!node.data.trim()||node.parentElement.closest('script,style,svg,#languageList,#guides b,small[lang]'))continue
 swap(node,'text',node.data,x=>node.data=x)
 }
 for(let el of document.querySelectorAll('[title],[placeholder],[aria-label],img[alt]'))for(let k of ['title','placeholder','aria-label','alt'])if(el.hasAttribute(k))swap(el,k,el.getAttribute(k),v=>el.setAttribute(k,v))
 for(let card of document.querySelectorAll('#guides article'))card.style.order=card.querySelector('b').lang===locale?'-1':'0'
 obs.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['title','placeholder','aria-label','alt']})
 }
 refresh()
}
window.addEventListener('DOMContentLoaded',localize)
window.ozText=tx