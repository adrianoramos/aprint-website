const RELEASES_URL = "https://api.github.com/repos/adrianoramos/aprint/releases/latest";
const RELEASES_PAGE = "https://github.com/adrianoramos/aprint/releases";
const FALLBACK_RELEASE = {
  tag_name: "v1.2.0",
  published_at: "",
  html_url: RELEASES_PAGE,
  assets: [{
    name: "Aprint-1.2.0-setup.exe",
    browser_download_url: "https://github.com/adrianoramos/aprint/releases/download/v1.2.0/Aprint-1.2.0-setup.exe"
  }]
};

const translations = {
  "pt-BR": {
    skip: "Pular para o conteúdo",
    brandHome: "Aprint — início",
    mainNavigation: "Navegação principal",
    languageLabel: "Idioma",
    navFeatures: "Recursos",
    navAbout: "Sobre",
    navDownload: "Download",
    pageTitle: "Aprint — Captura de tela grátis para Windows",
    pageDescription: "Capture e anote telas, oculte informações e reúna imagens em documentos com o Aprint, um aplicativo gratuito e de código aberto para Windows.",
    heroTitle: "Aprint — capture, anote e oculte informações",
    heroLead: "Aplicativo de captura de tela de código aberto: capture telas, proteja informações com máscaras e reúna imagens em documentos.",
    heroCta: "Baixar na Microsoft Store",
    heroAlt: "Captura de tela mostrando a seleção de uma região e a barra de ferramentas do Aprint.",
    introTitle: "Captura e edição de imagens",
    introBody: "Selecione uma área, um monitor ou todas as telas; marque os detalhes importantes e escolha se quer copiar, salvar ou continuar editando.",
    featuresTitle: "Recursos",
    captureTitle: "Captura de tela",
    captureBody: "Inicie a captura com um atalho global ou pelo ícone na bandeja do sistema. Escolha todos os monitores, a tela sob o cursor ou uma região retangular. Na seleção, a barra permite alternar entre as telas disponíveis. Configure o que acontece ao clicar fora da área, a ação após a captura, a pasta e o formato padrão.",
    regionCaptureAlt: "Captura de uma região da tela com a barra de ferramentas do Aprint.",
    regionCaptureCaption: "Selecione a região e use as ferramentas disponíveis durante a captura.",
    monitorCaptureAlt: "Barra de seleção para alternar entre telas e monitores.",
    monitorCaptureCaption: "Escolha a tela na barra de seleção de monitores.",
    captureSettingsAlt: "Configurações de modo de captura, ação após captura e formato de imagem.",
    captureSettingsCaption: "Defina modo, ação, localização e formato das capturas.",
    editTitle: "Anotações e edição",
    editBody: "Desenhe à mão livre, trace linhas e setas, adicione retângulos, círculos, texto, destaques e contadores numerados. Recorte a imagem e use desfazer e refazer para revisar as alterações. A captura pode ser anotada antes de concluir ou aberta no editor, onde também é possível copiar ou salvar em PNG, JPEG e BMP.",
    annotationToolsAlt: "Captura selecionada com desenhos, setas, formas, marcadores e ações de saída.",
    annotationToolsCaption: "Barra de ferramentas de anotação e ações da captura selecionada.",
    editorSettingsAlt: "Opções do editor para abertura, salvamento e escolha da ferramenta inicial.",
    editorSettingsCaption: "Opções para abertura do editor, ferramenta inicial e salvamento.",
    maskTitle: "Máscaras e reconhecimento de texto",
    maskBody: "Cubra informações com uma máscara de cor sólida ou pixelada e ajuste o tamanho dos pixels. A máscara automática usa o OCR do Windows para sugerir áreas de texto: revise cada sugestão, inclua ou exclua regiões e desenhe máscaras adicionais antes de aplicar.",
    maskMenuAlt: "Menu de máscaras com opções para pixelar, cobrir e iniciar a máscara automática.",
    maskMenuCaption: "Selecione a máscara sólida ou pixelada e ajuste suas opções.",
    maskReviewAlt: "Prévia de uma imagem com áreas pixeladas e controles para confirmar ou cancelar as máscaras.",
    maskReviewCaption: "Revise as regiões mascaradas antes de confirmar.",
    maskOcrAlt: "Regiões de texto detectadas automaticamente marcadas na imagem, com opções para aplicar ou cancelar as máscaras.",
    maskOcrCaption: "Revise as regiões de texto detectadas e aplique ou cancele as máscaras.",
    sessionTitle: "Sessões de documentos",
    sessionBody: "Escolha um modelo .docx e uma pasta de destino nas configurações. Inicie uma sessão pelo menu da bandeja ou pelo atalho configurado, envie capturas para o documento e encerre a sessão para salvá-lo. As imagens são adicionadas em sequência, com quebras de página entre elas. O documento usa o padrão aberto Office Open XML e é gerado sem precisar instalar o Microsoft Word.",
    sessionSettingsAlt: "Configurações de sessão para modelo de documento, pasta de destino e comportamento ao salvar.",
    sessionSettingsCaption: "Configure o modelo, a pasta de destino e o comportamento da sessão.",
    sessionSendAlt: "Captura em andamento com a ferramenta de texto selecionada e o comando para enviar a imagem ao documento.",
    sessionSendCaption: "Use “Enviar para documento” para incluir a captura na sessão ativa.",
    preferencesTitle: "Preferências e atalhos",
    preferencesBody: "Nas configurações, escolha o idioma, notificações e comportamento ao iniciar o Windows. Defina o atalho de captura — incluindo a tecla Print Screen — e atalhos separados para iniciar e encerrar sessões de documentos.",
    generalSettingsAlt: "Configurações gerais de inicialização, notificações, idioma e comportamento.",
    generalSettingsCaption: "Idioma, inicialização e notificações.",
    hotkeySettingsAlt: "Configurações do atalho de captura e dos atalhos de início e fim de sessão.",
    hotkeySettingsCaption: "Atalhos para captura e sessões de documentos.",
    aboutTitle: "Sobre o Aprint",
    aboutBody: "O Aprint é um aplicativo gratuito e de código aberto, licenciado sob GPL-3.0. Captura, edição de imagens, geração de documentos e reconhecimento de texto são processados localmente no computador.",
    sourceLink: "Código-fonte no GitHub",
    downloadTitle: "Download",
    windowsDownload: "Aprint para Windows",
    latestRelease: "Versão mais recente",
    downloadInstaller: "Baixar instalador",
    hashUnavailable: "Indisponível",
    requirements: "Requer Windows 10 versão 1809 ou posterior e .NET 10 Desktop Runtime.",
    runtimeLink: "Baixar runtime ↗",
    allReleases: "Todas as versões",
    footerGithub: "GitHub",
    footerLicense: "Licença GPL-3.0",
    footerPrivacy: "Política de privacidade"
  },
  en: {
    skip: "Skip to content",
    brandHome: "Aprint — home",
    mainNavigation: "Main navigation",
    languageLabel: "Language",
    navFeatures: "Features",
    navAbout: "About",
    navDownload: "Download",
    pageTitle: "Aprint — Free Screenshot Tool for Windows",
    pageDescription: "Capture and annotate screenshots, mask sensitive information, and save images to documents with Aprint, a free open-source Windows app.",
    heroTitle: "Aprint — capture, annotate, and hide information",
    heroLead: "An open-source Windows app to capture screens, mask information, and collect images in documents.",
    heroCta: "Download from Microsoft Store",
    heroAlt: "Screenshot showing a selected region and the Aprint toolbar.",
    introTitle: "Screenshot capture and editing",
    introBody: "Select a region, a monitor, or all screens; mark important details and choose whether to copy, save, or continue editing.",
    featuresTitle: "Features",
    captureTitle: "Screen capture",
    captureBody: "Start a capture with a global shortcut or from the system tray icon. Choose all monitors, the screen under the cursor, or a rectangular region. During selection, use the toolbar to switch between available screens. Configure what happens when clicking outside the region, the action after capture, the destination folder, and the default image format.",
    regionCaptureAlt: "A screen region selected with the Aprint capture toolbar.",
    regionCaptureCaption: "Select a region and use the available tools while capturing.",
    monitorCaptureAlt: "Toolbar for switching between screens and monitors.",
    monitorCaptureCaption: "Choose a screen from the monitor selection bar.",
    captureSettingsAlt: "Capture mode, after-capture action, and image format settings.",
    captureSettingsCaption: "Set the capture mode, action, destination, and image format.",
    editTitle: "Annotations and editing",
    editBody: "Draw freehand, add lines and arrows, rectangles, circles, text, highlights, and numbered counters. Crop the image and use undo and redo to review changes. Annotate before completing a capture or open it in the editor to copy or save as PNG, JPEG, or BMP.",
    annotationToolsAlt: "Selected capture with drawings, arrows, shapes, markers, and output actions.",
    annotationToolsCaption: "Annotation tools and available actions for the selected capture.",
    editorSettingsAlt: "Editor options for opening, saving, and selecting the initial tool.",
    editorSettingsCaption: "Options for opening the editor, its initial tool, and saving.",
    maskTitle: "Masks and text recognition",
    maskBody: "Cover image content with a solid-color or pixelated mask and adjust the pixel size. Automatic masking uses Windows OCR to suggest text regions: review each suggestion, include or exclude regions, and draw additional masks before applying.",
    maskMenuAlt: "Mask menu with pixelate, cover, and automatic masking options.",
    maskMenuCaption: "Choose a solid or pixelated mask and adjust its options.",
    maskReviewAlt: "Image preview with pixelated regions and controls to confirm or cancel masks.",
    maskReviewCaption: "Review masked regions before confirming.",
    maskOcrAlt: "Automatically detected text regions outlined in the image, with options to apply or cancel masks.",
    maskOcrCaption: "Review the detected text regions, then apply or cancel the masks.",
    sessionTitle: "Document sessions",
    sessionBody: "Choose a .docx template and output folder in Settings. Start a session from the tray menu or its shortcut, send captures to the document, then end the session to save it. Images are added in sequence with page breaks between them. The document uses the open Office Open XML standard and is generated without requiring Microsoft Word to be installed.",
    sessionSettingsAlt: "Document session settings for the template, output folder, and save behavior.",
    sessionSettingsCaption: "Set the document template, output folder, and session behavior.",
    sessionSendAlt: "Capture in progress with the text tool selected and the command to send the image to the document.",
    sessionSendCaption: "Use “Send to document” to add the capture to the active session.",
    preferencesTitle: "Preferences and shortcuts",
    preferencesBody: "In Settings, choose the language, notifications, and Windows startup behavior. Set a capture shortcut—including the Print Screen key—and separate shortcuts for starting and ending document sessions.",
    generalSettingsAlt: "General settings for startup, notifications, language, and behavior.",
    generalSettingsCaption: "Language, startup, and notifications.",
    hotkeySettingsAlt: "Capture shortcut settings and document session start and end shortcuts.",
    hotkeySettingsCaption: "Shortcuts for capture and document sessions.",
    aboutTitle: "About Aprint",
    aboutBody: "Aprint is a free and open-source application licensed under GPL-3.0. Capturing, image editing, document generation, and text recognition are processed locally on your computer.",
    sourceLink: "Source code on GitHub",
    downloadTitle: "Download",
    windowsDownload: "Aprint for Windows",
    latestRelease: "Latest version",
    downloadInstaller: "Download installer",
    hashUnavailable: "Unavailable",
    requirements: "Requires Windows 10 version 1809 or later and the .NET 10 Desktop Runtime.",
    runtimeLink: "Download runtime ↗",
    allReleases: "All releases",
    footerGithub: "GitHub",
    footerLicense: "GPL-3.0 license",
    footerPrivacy: "Privacy policy"
  },
  es: {
    skip: "Saltar al contenido",
    brandHome: "Aprint — inicio",
    mainNavigation: "Navegación principal",
    languageLabel: "Idioma",
    navFeatures: "Funciones",
    navAbout: "Acerca de",
    navDownload: "Descargar",
    pageTitle: "Aprint — Capturas de pantalla gratis para Windows",
    pageDescription: "Captura y anota pantallas, oculta información y reúne imágenes en documentos con Aprint, una aplicación gratuita y de código abierto para Windows.",
    heroTitle: "Aprint — captura, anota y oculta información",
    heroLead: "Una aplicación de código abierto para Windows: captura pantallas, protege información con máscaras y reúne imágenes en documentos.",
    heroCta: "Descargar desde Microsoft Store",
    heroAlt: "Captura de pantalla con una región seleccionada y la barra de herramientas de Aprint.",
    introTitle: "Captura y edición de imágenes",
    introBody: "Selecciona una región, un monitor o todas las pantallas; marca los detalles importantes y elige si quieres copiar, guardar o seguir editando.",
    featuresTitle: "Funciones",
    captureTitle: "Captura de pantalla",
    captureBody: "Inicia una captura con un atajo global o desde el icono de la bandeja del sistema. Elige todos los monitores, la pantalla bajo el cursor o una región rectangular. Durante la selección, usa la barra para cambiar entre las pantallas disponibles. Configura qué ocurre al hacer clic fuera de la región, la acción posterior, la carpeta de destino y el formato de imagen predeterminado.",
    regionCaptureAlt: "Región de la pantalla seleccionada con la barra de captura de Aprint.",
    regionCaptureCaption: "Selecciona una región y usa las herramientas disponibles durante la captura.",
    monitorCaptureAlt: "Barra para cambiar entre pantallas y monitores.",
    monitorCaptureCaption: "Elige la pantalla en la barra de selección de monitores.",
    captureSettingsAlt: "Configuración del modo de captura, acción posterior y formato de imagen.",
    captureSettingsCaption: "Define el modo, la acción, la carpeta y el formato de las capturas.",
    editTitle: "Anotaciones y edición",
    editBody: "Dibuja a mano alzada y añade líneas, flechas, rectángulos, círculos, texto, resaltados y contadores numerados. Recorta la imagen y usa deshacer y rehacer para revisar los cambios. Anota antes de completar la captura o ábrela en el editor para copiarla o guardarla en PNG, JPEG o BMP.",
    annotationToolsAlt: "Captura seleccionada con dibujos, flechas, formas, marcadores y acciones de salida.",
    annotationToolsCaption: "Herramientas de anotación y acciones disponibles para la captura.",
    editorSettingsAlt: "Opciones del editor para abrir, guardar y elegir la herramienta inicial.",
    editorSettingsCaption: "Opciones para abrir el editor, elegir la herramienta inicial y guardar.",
    maskTitle: "Máscaras y reconocimiento de texto",
    maskBody: "Cubre partes de la imagen con una máscara de color sólido o pixelada y ajusta el tamaño de píxel. La máscara automática usa el OCR de Windows para sugerir regiones de texto: revisa cada sugerencia, incluye o excluye regiones y dibuja máscaras adicionales antes de aplicarlas.",
    maskMenuAlt: "Menú de máscaras con opciones para pixelar, cubrir e iniciar la máscara automática.",
    maskMenuCaption: "Elige una máscara sólida o pixelada y ajusta sus opciones.",
    maskReviewAlt: "Vista previa con regiones pixeladas y controles para confirmar o cancelar las máscaras.",
    maskReviewCaption: "Revisa las regiones enmascaradas antes de confirmar.",
    maskOcrAlt: "Regiones de texto detectadas automáticamente marcadas en la imagen, con opciones para aplicar o cancelar las máscaras.",
    maskOcrCaption: "Revisa las regiones de texto detectadas y aplica o cancela las máscaras.",
    sessionTitle: "Sesiones de documentos",
    sessionBody: "Elige una plantilla .docx y una carpeta de destino en Configuración. Inicia una sesión desde el menú de la bandeja o con su atajo, envía capturas al documento y termina la sesión para guardarlo. Las imágenes se añaden en secuencia, con saltos de página entre ellas. El documento utiliza el estándar abierto Office Open XML y se genera sin necesidad de instalar Microsoft Word.",
    sessionSettingsAlt: "Configuración de la sesión para la plantilla, carpeta de destino y opciones de guardado.",
    sessionSettingsCaption: "Configura la plantilla, la carpeta de destino y el comportamiento de la sesión.",
    sessionSendAlt: "Captura en curso con la herramienta de texto seleccionada y el comando para enviar la imagen al documento.",
    sessionSendCaption: "Usa “Enviar al documento” para añadir la captura a la sesión activa.",
    preferencesTitle: "Preferencias y atajos",
    preferencesBody: "En Configuración, elige el idioma, las notificaciones y el inicio con Windows. Define un atajo de captura —incluida la tecla Print Screen— y atajos separados para iniciar y terminar sesiones de documentos.",
    generalSettingsAlt: "Configuración general de inicio, notificaciones, idioma y comportamiento.",
    generalSettingsCaption: "Idioma, inicio y notificaciones.",
    hotkeySettingsAlt: "Atajos de captura y para iniciar y terminar sesiones de documentos.",
    hotkeySettingsCaption: "Atajos para capturas y sesiones de documentos.",
    aboutTitle: "Acerca de Aprint",
    aboutBody: "Aprint es una aplicación gratuita y de código abierto, con licencia GPL-3.0. La captura, edición de imágenes, generación de documentos y reconocimiento de texto se procesan localmente en el equipo.",
    sourceLink: "Código fuente en GitHub",
    downloadTitle: "Descargar",
    windowsDownload: "Aprint para Windows",
    latestRelease: "Última versión",
    downloadInstaller: "Descargar instalador",
    hashUnavailable: "No disponible",
    requirements: "Requiere Windows 10 versión 1809 o posterior y .NET 10 Desktop Runtime.",
    runtimeLink: "Descargar runtime ↗",
    allReleases: "Todas las versiones",
    footerGithub: "GitHub",
    footerLicense: "Licencia GPL-3.0",
    footerPrivacy: "Política de privacidad"
  },
  ja: {
    skip: "コンテンツへスキップ",
    brandHome: "Aprint — ホーム",
    mainNavigation: "メインナビゲーション",
    languageLabel: "言語",
    navFeatures: "機能",
    navAbout: "概要",
    navDownload: "ダウンロード",
    pageTitle: "Aprint — Windows向け無料スクリーンショットツール",
    pageDescription: "Windows向けの無料オープンソースアプリAprintで、画面をキャプチャして注釈を追加し、機密情報をマスクして、画像をドキュメントに保存できます。",
    heroTitle: "Aprint — キャプチャ、注釈、情報の非表示",
    heroLead: "画面をキャプチャし、情報をマスクして、画像をドキュメントにまとめられるWindows向けオープンソースアプリです。",
    heroCta: "Microsoft Storeからダウンロード",
    heroAlt: "範囲を選択し、Aprintのツールバーを表示したスクリーンショット。",
    introTitle: "スクリーンショットのキャプチャと編集",
    introBody: "範囲、モニター、またはすべての画面を選択し、重要な箇所に印を付けて、コピー、保存、編集の続行から選べます。",
    featuresTitle: "機能",
    captureTitle: "画面キャプチャ",
    captureBody: "グローバルショートカットまたはシステムトレイアイコンからキャプチャを開始できます。すべてのモニター、カーソル下の画面、または矩形範囲を選択します。選択中はツールバーから画面を切り替えられます。範囲外をクリックしたときの動作、キャプチャ後の処理、保存先フォルダー、既定の画像形式を設定できます。",
    regionCaptureAlt: "Aprintのキャプチャツールバーで画面範囲を選択した状態。",
    regionCaptureCaption: "範囲を選択し、キャプチャ中に利用できるツールを使います。",
    monitorCaptureAlt: "画面やモニターを切り替えるツールバー。",
    monitorCaptureCaption: "モニター選択バーから画面を選びます。",
    captureSettingsAlt: "キャプチャモード、キャプチャ後の処理、画像形式の設定。",
    captureSettingsCaption: "キャプチャモード、処理、保存先、画像形式を設定します。",
    editTitle: "注釈と編集",
    editBody: "フリーハンドで描画したり、線、矢印、長方形、円、テキスト、ハイライト、番号付きカウンターを追加したりできます。画像をトリミングし、元に戻す・やり直すで変更を確認できます。キャプチャの完了前に注釈を付けるか、エディターで開いてPNG、JPEG、BMP形式でコピーまたは保存できます。",
    annotationToolsAlt: "描画、矢印、図形、マーカー、出力操作を含むキャプチャ。",
    annotationToolsCaption: "選択したキャプチャの注釈ツールと利用可能な操作。",
    editorSettingsAlt: "エディターの起動、保存、初期ツールに関する設定。",
    editorSettingsCaption: "エディターの起動方法、初期ツール、保存の設定。",
    maskTitle: "マスクとテキスト認識",
    maskBody: "単色またはピクセル化マスクで画像の内容を覆い、ピクセルサイズを調整できます。自動マスクはWindows OCRでテキスト範囲を提案します。各候補を確認し、範囲を含めるか除外するか選び、適用前にマスクを追加できます。",
    maskMenuAlt: "ピクセル化、塗りつぶし、自動マスクのオプションを含むマスクメニュー。",
    maskMenuCaption: "単色またはピクセル化マスクを選び、オプションを調整します。",
    maskReviewAlt: "ピクセル化された範囲と、マスクを確定またはキャンセルする操作を表示した画像プレビュー。",
    maskReviewCaption: "確定する前にマスク範囲を確認します。",
    maskOcrAlt: "自動検出されたテキスト範囲が枠で示され、マスクの適用またはキャンセルを選べる画像。",
    maskOcrCaption: "検出されたテキスト範囲を確認し、マスクを適用またはキャンセルします。",
    sessionTitle: "ドキュメントセッション",
    sessionBody: "設定で.docxテンプレートと出力フォルダーを選びます。トレイメニューまたはショートカットからセッションを開始し、キャプチャをドキュメントに送信して、セッションを終了すると保存されます。画像は順番に追加され、画像ごとに改ページされます。ドキュメントはオープン標準のOffice Open XMLを使用し、Microsoft Wordをインストールせずに生成されます。",
    sessionSettingsAlt: "テンプレート、出力フォルダー、保存動作のドキュメントセッション設定。",
    sessionSettingsCaption: "ドキュメントテンプレート、出力フォルダー、セッション動作を設定します。",
    sessionSendAlt: "テキストツールを選択し、画像をドキュメントに送るコマンドを表示したキャプチャ画面。",
    sessionSendCaption: "「ドキュメントに送信」を使って、キャプチャを進行中のセッションに追加します。",
    preferencesTitle: "設定とショートカット",
    preferencesBody: "設定で言語、通知、Windows起動時の動作を選択できます。Print Screenキーを含むキャプチャ用ショートカットと、ドキュメントセッションの開始・終了用ショートカットを設定できます。",
    generalSettingsAlt: "起動、通知、言語、動作に関する一般設定。",
    generalSettingsCaption: "言語、起動、通知。",
    hotkeySettingsAlt: "キャプチャおよびドキュメントセッションの開始・終了ショートカット設定。",
    hotkeySettingsCaption: "キャプチャとドキュメントセッションのショートカット。",
    aboutTitle: "Aprintについて",
    aboutBody: "AprintはGPL-3.0でライセンスされた無料のオープンソースアプリです。キャプチャ、画像編集、ドキュメント生成、テキスト認識はお使いのコンピューター上でローカルに処理されます。",
    sourceLink: "GitHubのソースコード",
    downloadTitle: "ダウンロード",
    windowsDownload: "Windows版Aprint",
    latestRelease: "最新バージョン",
    downloadInstaller: "インストーラーをダウンロード",
    hashUnavailable: "利用できません",
    requirements: "Windows 10 バージョン1809以降と.NET 10 Desktop Runtimeが必要です。",
    runtimeLink: "ランタイムをダウンロード ↗",
    allReleases: "すべてのリリース",
    footerGithub: "GitHub",
    footerLicense: "GPL-3.0ライセンス",
    footerPrivacy: "プライバシーポリシー"
  },
  de: {
    skip: "Zum Inhalt springen",
    brandHome: "Aprint — Startseite",
    mainNavigation: "Hauptnavigation",
    languageLabel: "Sprache",
    navFeatures: "Funktionen",
    navAbout: "Über Aprint",
    navDownload: "Herunterladen",
    pageTitle: "Aprint — Kostenloses Screenshot-Tool für Windows",
    pageDescription: "Mit Aprint, einer kostenlosen Open-Source-App für Windows, können Sie Screenshots aufnehmen und annotieren, vertrauliche Informationen maskieren und Bilder in Dokumenten speichern.",
    heroTitle: "Aprint — aufnehmen, annotieren und Informationen verbergen",
    heroLead: "Eine Open-Source-App für Windows, um Bildschirme aufzunehmen, Informationen zu maskieren und Bilder in Dokumenten zu sammeln.",
    heroCta: "Im Microsoft Store herunterladen",
    heroAlt: "Screenshot mit ausgewähltem Bereich und Aprint-Symbolleiste.",
    introTitle: "Screenshots aufnehmen und bearbeiten",
    introBody: "Wählen Sie einen Bereich, einen Monitor oder alle Bildschirme aus, markieren Sie wichtige Details und entscheiden Sie, ob Sie kopieren, speichern oder weiterbearbeiten möchten.",
    featuresTitle: "Funktionen",
    captureTitle: "Bildschirmaufnahme",
    captureBody: "Starten Sie eine Aufnahme über eine globale Tastenkombination oder das Symbol im Infobereich. Wählen Sie alle Monitore, den Bildschirm unter dem Cursor oder einen rechteckigen Bereich aus. Während der Auswahl können Sie über die Symbolleiste zwischen verfügbaren Bildschirmen wechseln. Legen Sie fest, was beim Klicken außerhalb des Bereichs geschieht, welche Aktion nach der Aufnahme ausgeführt wird, welcher Zielordner verwendet wird und welches Bildformat standardmäßig gilt.",
    regionCaptureAlt: "Ein Bildschirmbereich ist mit der Aprint-Aufnahmesymbolleiste ausgewählt.",
    regionCaptureCaption: "Wählen Sie einen Bereich aus und verwenden Sie die verfügbaren Werkzeuge während der Aufnahme.",
    monitorCaptureAlt: "Symbolleiste zum Wechseln zwischen Bildschirmen und Monitoren.",
    monitorCaptureCaption: "Wählen Sie einen Bildschirm über die Monitorauswahlleiste aus.",
    captureSettingsAlt: "Einstellungen für Aufnahmemodus, Aktion nach der Aufnahme und Bildformat.",
    captureSettingsCaption: "Legen Sie Aufnahmemodus, Aktion, Zielordner und Bildformat fest.",
    editTitle: "Anmerkungen und Bearbeitung",
    editBody: "Zeichnen Sie freihändig und fügen Sie Linien, Pfeile, Rechtecke, Kreise, Text, Hervorhebungen und nummerierte Zähler hinzu. Schneiden Sie das Bild zu und prüfen Sie Änderungen mit Rückgängig und Wiederholen. Annotieren Sie die Aufnahme vor dem Abschließen oder öffnen Sie sie im Editor, um sie zu kopieren oder als PNG, JPEG oder BMP zu speichern.",
    annotationToolsAlt: "Ausgewählte Aufnahme mit Zeichnungen, Pfeilen, Formen, Markierungen und Ausgabeaktionen.",
    annotationToolsCaption: "Anmerkungswerkzeuge und verfügbare Aktionen für die ausgewählte Aufnahme.",
    editorSettingsAlt: "Editoroptionen zum Öffnen und Speichern sowie zur Auswahl des Anfangswerkzeugs.",
    editorSettingsCaption: "Optionen zum Öffnen des Editors, zum Anfangswerkzeug und zum Speichern.",
    maskTitle: "Masken und Texterkennung",
    maskBody: "Verdecken Sie Bildinhalte mit einer einfarbigen oder verpixelten Maske und passen Sie die Pixelgröße an. Die automatische Maskierung verwendet die Windows-OCR, um Textbereiche vorzuschlagen: Prüfen Sie jeden Vorschlag, schließen Sie Bereiche ein oder aus und zeichnen Sie vor dem Anwenden weitere Masken.",
    maskMenuAlt: "Maskenmenü mit Optionen zum Verpixeln, Abdecken und automatischen Maskieren.",
    maskMenuCaption: "Wählen Sie eine einfarbige oder verpixelte Maske und passen Sie deren Optionen an.",
    maskReviewAlt: "Bildvorschau mit verpixelten Bereichen und Steuerelementen zum Bestätigen oder Abbrechen der Masken.",
    maskReviewCaption: "Prüfen Sie maskierte Bereiche, bevor Sie sie bestätigen.",
    maskOcrAlt: "Automatisch erkannte Textbereiche sind im Bild umrandet; Masken können angewendet oder abgebrochen werden.",
    maskOcrCaption: "Prüfen Sie die erkannten Textbereiche und wenden Sie die Masken an oder brechen Sie den Vorgang ab.",
    sessionTitle: "Dokumentsitzungen",
    sessionBody: "Wählen Sie in den Einstellungen eine .docx-Vorlage und einen Ausgabeordner aus. Starten Sie eine Sitzung über das Infobereichsmenü oder die entsprechende Tastenkombination, senden Sie Aufnahmen an das Dokument und beenden Sie die Sitzung, um es zu speichern. Bilder werden der Reihe nach eingefügt und durch Seitenumbrüche getrennt. Das Dokument verwendet den offenen Standard Office Open XML und wird ohne installiertes Microsoft Word erstellt.",
    sessionSettingsAlt: "Einstellungen für Dokumentsitzungen: Vorlage, Ausgabeordner und Speicherverhalten.",
    sessionSettingsCaption: "Legen Sie Dokumentvorlage, Ausgabeordner und Sitzungsverhalten fest.",
    sessionSendAlt: "Laufende Aufnahme mit ausgewähltem Textwerkzeug und dem Befehl zum Senden des Bildes an das Dokument.",
    sessionSendCaption: "Verwenden Sie „An Dokument senden“, um die Aufnahme zur aktiven Sitzung hinzuzufügen.",
    preferencesTitle: "Einstellungen und Tastenkombinationen",
    preferencesBody: "Wählen Sie in den Einstellungen Sprache, Benachrichtigungen und das Verhalten beim Windows-Start. Legen Sie eine Tastenkombination für Aufnahmen fest – einschließlich der Druck-Taste – sowie separate Tastenkombinationen zum Starten und Beenden von Dokumentsitzungen.",
    generalSettingsAlt: "Allgemeine Einstellungen für Start, Benachrichtigungen, Sprache und Verhalten.",
    generalSettingsCaption: "Sprache, Start und Benachrichtigungen.",
    hotkeySettingsAlt: "Tastenkombinationen für Aufnahmen sowie zum Starten und Beenden von Dokumentsitzungen.",
    hotkeySettingsCaption: "Tastenkombinationen für Aufnahmen und Dokumentsitzungen.",
    aboutTitle: "Über Aprint",
    aboutBody: "Aprint ist eine kostenlose Open-Source-Anwendung unter der GPL-3.0-Lizenz. Aufnahmen, Bildbearbeitung, Dokumenterstellung und Texterkennung werden lokal auf Ihrem Computer verarbeitet.",
    sourceLink: "Quellcode auf GitHub",
    downloadTitle: "Download",
    windowsDownload: "Aprint für Windows",
    latestRelease: "Neueste Version",
    downloadInstaller: "Installationsprogramm herunterladen",
    hashUnavailable: "Nicht verfügbar",
    requirements: "Erfordert Windows 10 Version 1809 oder höher und die .NET 10 Desktop Runtime.",
    runtimeLink: "Runtime herunterladen ↗",
    allReleases: "Alle Versionen",
    footerGithub: "GitHub",
    footerLicense: "GPL-3.0-Lizenz",
    footerPrivacy: "Datenschutzerklärung"
  },
  fr: {
    skip: "Aller au contenu",
    brandHome: "Aprint — accueil",
    mainNavigation: "Navigation principale",
    languageLabel: "Langue",
    navFeatures: "Fonctionnalités",
    navAbout: "À propos",
    navDownload: "Télécharger",
    pageTitle: "Aprint — Outil de capture d’écran gratuit pour Windows",
    pageDescription: "Capturez et annotez des écrans, masquez des informations sensibles et enregistrez des images dans des documents avec Aprint, une application gratuite et open source pour Windows.",
    heroTitle: "Aprint — capturez, annotez et masquez des informations",
    heroLead: "Une application open source pour Windows permettant de capturer des écrans, de masquer des informations et de regrouper des images dans des documents.",
    heroCta: "Télécharger depuis le Microsoft Store",
    heroAlt: "Capture d’écran montrant une zone sélectionnée et la barre d’outils Aprint.",
    introTitle: "Capture et édition de captures d’écran",
    introBody: "Sélectionnez une zone, un moniteur ou tous les écrans, marquez les détails importants et choisissez de copier, d’enregistrer ou de continuer la modification.",
    featuresTitle: "Fonctionnalités",
    captureTitle: "Capture d’écran",
    captureBody: "Lancez une capture à l’aide d’un raccourci global ou de l’icône dans la zone de notification. Choisissez tous les moniteurs, l’écran sous le curseur ou une zone rectangulaire. Pendant la sélection, utilisez la barre d’outils pour passer d’un écran disponible à l’autre. Configurez le comportement d’un clic en dehors de la zone, l’action après la capture, le dossier de destination et le format d’image par défaut.",
    regionCaptureAlt: "Zone de l’écran sélectionnée avec la barre d’outils de capture Aprint.",
    regionCaptureCaption: "Sélectionnez une zone et utilisez les outils disponibles pendant la capture.",
    monitorCaptureAlt: "Barre d’outils permettant de passer d’un écran ou moniteur à l’autre.",
    monitorCaptureCaption: "Choisissez un écran dans la barre de sélection des moniteurs.",
    captureSettingsAlt: "Paramètres du mode de capture, de l’action après capture et du format d’image.",
    captureSettingsCaption: "Définissez le mode de capture, l’action, la destination et le format d’image.",
    editTitle: "Annotations et modification",
    editBody: "Dessinez à main levée et ajoutez des lignes, des flèches, des rectangles, des cercles, du texte, des surlignages et des compteurs numérotés. Recadrez l’image et utilisez les commandes Annuler et Rétablir pour examiner les modifications. Annotez la capture avant de la terminer ou ouvrez-la dans l’éditeur pour la copier ou l’enregistrer au format PNG, JPEG ou BMP.",
    annotationToolsAlt: "Capture sélectionnée avec dessins, flèches, formes, marqueurs et actions de sortie.",
    annotationToolsCaption: "Outils d’annotation et actions disponibles pour la capture sélectionnée.",
    editorSettingsAlt: "Options de l’éditeur pour l’ouverture, l’enregistrement et le choix de l’outil initial.",
    editorSettingsCaption: "Options d’ouverture de l’éditeur, de l’outil initial et d’enregistrement.",
    maskTitle: "Masques et reconnaissance de texte",
    maskBody: "Masquez le contenu d’une image avec un masque uni ou pixélisé et ajustez la taille des pixels. Le masquage automatique utilise la reconnaissance optique de caractères de Windows pour suggérer des zones de texte : examinez chaque suggestion, incluez ou excluez des zones et dessinez des masques supplémentaires avant de les appliquer.",
    maskMenuAlt: "Menu des masques avec les options de pixellisation, de recouvrement et de masquage automatique.",
    maskMenuCaption: "Choisissez un masque uni ou pixélisé et ajustez ses options.",
    maskReviewAlt: "Aperçu de l’image avec des zones pixélisées et des commandes pour confirmer ou annuler les masques.",
    maskReviewCaption: "Examinez les zones masquées avant de confirmer.",
    maskOcrAlt: "Zones de texte détectées automatiquement et encadrées dans l’image, avec des options pour appliquer ou annuler les masques.",
    maskOcrCaption: "Examinez les zones de texte détectées, puis appliquez ou annulez les masques.",
    sessionTitle: "Sessions de documents",
    sessionBody: "Choisissez un modèle .docx et un dossier de sortie dans les paramètres. Lancez une session depuis le menu de la zone de notification ou à l’aide de son raccourci, envoyez les captures dans le document, puis terminez la session pour l’enregistrer. Les images sont ajoutées dans l’ordre et séparées par des sauts de page. Le document utilise le standard ouvert Office Open XML et est généré sans nécessiter l’installation de Microsoft Word.",
    sessionSettingsAlt: "Paramètres de session de document pour le modèle, le dossier de sortie et le comportement d’enregistrement.",
    sessionSettingsCaption: "Définissez le modèle du document, le dossier de sortie et le comportement de la session.",
    sessionSendAlt: "Capture en cours avec l’outil texte sélectionné et la commande permettant d’envoyer l’image au document.",
    sessionSendCaption: "Utilisez « Envoyer au document » pour ajouter la capture à la session active.",
    preferencesTitle: "Préférences et raccourcis",
    preferencesBody: "Dans les paramètres, choisissez la langue, les notifications et le comportement au démarrage de Windows. Définissez un raccourci de capture, y compris la touche Impr. écran, ainsi que des raccourcis distincts pour démarrer et terminer les sessions de documents.",
    generalSettingsAlt: "Paramètres généraux de démarrage, de notifications, de langue et de comportement.",
    generalSettingsCaption: "Langue, démarrage et notifications.",
    hotkeySettingsAlt: "Paramètres des raccourcis de capture et de démarrage et de fin des sessions de documents.",
    hotkeySettingsCaption: "Raccourcis pour les captures et les sessions de documents.",
    aboutTitle: "À propos d’Aprint",
    aboutBody: "Aprint est une application gratuite et open source sous licence GPL-3.0. Les captures, la modification d’images, la génération de documents et la reconnaissance de texte sont traitées localement sur votre ordinateur.",
    sourceLink: "Code source sur GitHub",
    downloadTitle: "Télécharger",
    windowsDownload: "Aprint pour Windows",
    latestRelease: "Dernière version",
    downloadInstaller: "Télécharger le programme d’installation",
    hashUnavailable: "Indisponible",
    requirements: "Nécessite Windows 10 version 1809 ou ultérieure et le runtime .NET 10 Desktop.",
    runtimeLink: "Télécharger le runtime ↗",
    allReleases: "Toutes les versions",
    footerGithub: "GitHub",
    footerLicense: "Licence GPL-3.0",
    footerPrivacy: "Politique de confidentialité"
  },
  "zh-CN": {
    skip: "跳转到正文",
    brandHome: "Aprint — 首页",
    mainNavigation: "主导航",
    languageLabel: "语言",
    navFeatures: "功能",
    navAbout: "关于",
    navDownload: "下载",
    pageTitle: "Aprint — Windows 免费截图工具",
    pageDescription: "使用 Aprint（适用于 Windows 的免费开源应用）截取和标注屏幕、遮挡敏感信息，并将图像保存到文档中。",
    heroTitle: "Aprint — 截图、标注并隐藏信息",
    heroLead: "一款适用于 Windows 的开源应用，可截取屏幕、遮挡信息，并将图像汇集到文档中。",
    heroCta: "从 Microsoft Store 下载",
    heroAlt: "显示已选区域和 Aprint 工具栏的屏幕截图。",
    introTitle: "屏幕截图与编辑",
    introBody: "选择一个区域、一台显示器或所有屏幕；标记重要细节，然后选择复制、保存或继续编辑。",
    featuresTitle: "功能",
    captureTitle: "屏幕截图",
    captureBody: "使用全局快捷键或系统托盘图标开始截图。可选择所有显示器、光标所在屏幕或矩形区域。选择过程中，可使用工具栏切换可用屏幕。还可配置点击区域外时的行为、截图后的操作、目标文件夹和默认图像格式。",
    regionCaptureAlt: "使用 Aprint 截图工具栏选定的屏幕区域。",
    regionCaptureCaption: "选择区域，并在截图过程中使用可用工具。",
    monitorCaptureAlt: "用于切换屏幕和显示器的工具栏。",
    monitorCaptureCaption: "从显示器选择栏中选择屏幕。",
    captureSettingsAlt: "截图模式、截图后操作和图像格式设置。",
    captureSettingsCaption: "设置截图模式、操作、目标位置和图像格式。",
    editTitle: "标注与编辑",
    editBody: "可以自由绘制，添加直线、箭头、矩形、圆形、文本、高亮和编号计数器。裁剪图像，并使用撤销和重做查看更改。可在完成截图前添加标注，也可在编辑器中打开图像并复制或保存为 PNG、JPEG 或 BMP 格式。",
    annotationToolsAlt: "包含绘图、箭头、形状、标记和输出操作的已选截图。",
    annotationToolsCaption: "所选截图的标注工具和可用操作。",
    editorSettingsAlt: "用于打开和保存编辑器及选择初始工具的选项。",
    editorSettingsCaption: "编辑器打开方式、初始工具和保存选项。",
    maskTitle: "遮挡与文本识别",
    maskBody: "使用纯色或像素化遮罩覆盖图像内容，并调整像素大小。自动遮挡功能使用 Windows OCR 建议文本区域：查看每项建议，选择包含或排除区域，并在应用前绘制其他遮罩。",
    maskMenuAlt: "遮挡菜单，包含像素化、覆盖和自动遮挡选项。",
    maskMenuCaption: "选择纯色或像素化遮罩并调整选项。",
    maskReviewAlt: "图像预览中显示像素化区域，以及确认或取消遮罩的控件。",
    maskReviewCaption: "确认前检查已遮挡区域。",
    maskOcrAlt: "图像中自动检测并框出的文本区域，可选择应用或取消遮罩。",
    maskOcrCaption: "检查检测到的文本区域，然后应用或取消遮罩。",
    sessionTitle: "文档会话",
    sessionBody: "在设置中选择 .docx 模板和输出文件夹。从系统托盘菜单或快捷键启动会话，将截图发送到文档，然后结束会话以保存文档。图像按顺序添加，彼此之间插入分页符。文档使用开放的 Office Open XML 标准生成，无需安装 Microsoft Word。",
    sessionSettingsAlt: "文档会话设置，包括模板、输出文件夹和保存行为。",
    sessionSettingsCaption: "设置文档模板、输出文件夹和会话行为。",
    sessionSendAlt: "正在进行的截图，已选中文本工具，并显示将图像发送到文档的命令。",
    sessionSendCaption: "使用“发送到文档”将截图添加到当前会话。",
    preferencesTitle: "首选项与快捷键",
    preferencesBody: "在设置中选择语言、通知和 Windows 启动行为。设置截图快捷键（包括 Print Screen 键），并分别设置启动和结束文档会话的快捷键。",
    generalSettingsAlt: "启动、通知、语言和行为的常规设置。",
    generalSettingsCaption: "语言、启动和通知。",
    hotkeySettingsAlt: "截图以及启动和结束文档会话的快捷键设置。",
    hotkeySettingsCaption: "截图和文档会话快捷键。",
    aboutTitle: "关于 Aprint",
    aboutBody: "Aprint 是一款依据 GPL-3.0 许可的免费开源应用。截图、图像编辑、文档生成和文本识别均在您的计算机本地处理。",
    sourceLink: "GitHub 上的源代码",
    downloadTitle: "下载",
    windowsDownload: "适用于 Windows 的 Aprint",
    latestRelease: "最新版本",
    downloadInstaller: "下载安装程序",
    hashUnavailable: "不可用",
    requirements: "需要 Windows 10 版本 1809 或更高版本，以及 .NET 10 Desktop Runtime。",
    runtimeLink: "下载运行时 ↗",
    allReleases: "所有版本",
    footerGithub: "GitHub",
    footerLicense: "GPL-3.0 许可",
    footerPrivacy: "隐私政策"
  }
};

const languageSelect = document.querySelector("#language");
const releaseDate = document.querySelector("#release-date");

function chooseLanguage() {
  const savedLanguage = localStorage.getItem("aprint-site-language");
  if (Object.hasOwn(translations, savedLanguage)) return savedLanguage;
  const browserLanguage = navigator.language.toLowerCase().split("-")[0];
  if (browserLanguage === "pt") return "pt-BR";
  if (browserLanguage === "es") return "es";
  if (browserLanguage === "ja") return "ja";
  if (browserLanguage === "de") return "de";
  if (browserLanguage === "fr") return "fr";
  if (browserLanguage === "zh") return "zh-CN";
  return "en";
}

function setLanguage(language) {
  const selected = Object.hasOwn(translations, language) ? language : "en";
  const strings = translations[selected];
  document.documentElement.lang = selected;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = strings[element.dataset.i18n];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    const value = strings[element.dataset.i18nAlt];
    if (value !== undefined) element.alt = value;
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    const value = strings[element.dataset.i18nAria];
    if (value !== undefined) element.setAttribute("aria-label", value);
  });

  document.title = strings.pageTitle;
  document.querySelector('meta[name="description"]').content = strings.pageDescription;
  document.querySelector('meta[property="og:title"]').content = strings.pageTitle;
  document.querySelector('meta[property="og:description"]').content = strings.pageDescription;
  languageSelect.value = selected;

  if (releaseDate.dataset.date) updateReleaseDate(releaseDate.dataset.date, selected);
}

function updateReleaseDate(value, language) {
  const date = new Date(value);
  if (!Number.isNaN(date.valueOf())) {
    const locale = language === "pt-BR" ? "pt-BR" : language;
    releaseDate.textContent = new Intl.DateTimeFormat(locale, { dateStyle: "medium" }).format(date);
  }
}

function displayRelease(release) {
  const version = release.tag_name || FALLBACK_RELEASE.tag_name;
  const installer = release.assets?.find((asset) => /\.exe$/i.test(asset.name));
  const fallbackInstaller = FALLBACK_RELEASE.assets[0];
  const downloadAsset = installer?.browser_download_url ? installer : fallbackInstaller;
  const digest = /^sha256:([a-f0-9]{64})$/i.exec(downloadAsset.digest || "");
  const hashValue = document.querySelector("#installer-hash-value");
  document.querySelector("#release-version").textContent = version;
  document.querySelector("#download-button").href = downloadAsset.browser_download_url;
  hashValue.textContent = digest ? digest[1] : "";
  hashValue.hidden = !digest;
  document.querySelector("#installer-hash-unavailable").hidden = !!digest;
  document.querySelector("#release-link").href = release.html_url || RELEASES_PAGE;

  if (release.published_at) {
    releaseDate.dataset.date = release.published_at;
    updateReleaseDate(release.published_at, languageSelect.value);
  }
}

async function loadLatestRelease() {
  try {
    const response = await fetch(RELEASES_URL, { headers: { Accept: "application/vnd.github+json" } });
    if (!response.ok) throw new Error(`GitHub Releases returned HTTP ${response.status}`);
    displayRelease(await response.json());
  } catch (error) {
    console.info("Latest release metadata unavailable; using the last known release.", error);
    displayRelease(FALLBACK_RELEASE);
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
languageSelect.addEventListener("change", () => {
  setLanguage(languageSelect.value);
  localStorage.setItem("aprint-site-language", languageSelect.value);
});
setLanguage(chooseLanguage());
loadLatestRelease();
