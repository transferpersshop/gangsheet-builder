/* =========================================================
   GLOBAL ERROR HANDLER
   ========================================================= */
window.addEventListener('error', (e) => {
  console.error('Uncaught error:', e.error || e.message);
});
window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled promise rejection:', e.reason);
});

/* =========================================================
   I18N
   ========================================================= */
const I18N = {
  nl: {
    /* ── v2.53: volledige editor-vertalingen ── */
    whiteWarnSuffix:'bevat een groot wit vlak dat als wítte inkt wordt meegeprint. Bedoeld? Zo niet: open de logo-editor en gebruik \'Verwijder wit\'.',
    /* ── v2.56.4: gegroepeerde waarschuwingen ── */
    warnGroupThinPrefix:(n)=>`${n} logo's vallen`, warnGroupWhitePrefix:(n)=>`${n} logo's bevatten`,
    warnGroupThinSuffix:'onder de minimale 0,5 mm lijndikte — dunne details worden mogelijk niet (wit) geprint. Vergroot de logo\'s of maak lijnen dikker.',
    warnGroupWhiteSuffix:'een groot wit vlak dat als wítte inkt wordt meegeprint. Bedoeld? Zo niet: open de logo-editor en gebruik \'Verwijder wit\'.',
    warnShowList:'Toon welke logo\'s', warnHideList:'Verberg lijst', warnDismiss:'Melding sluiten',
    infoTipThin:'Minimale lijndikte', infoTipThinBody:'Houd lijnen, letters en details minimaal 0,5 mm dik op ware printgrootte. Dunner dan dat wordt de witte onderlaag van de DTF-print onbetrouwbaar. De builder waarschuwt automatisch als een logo hieronder komt — vergroot dan het logo of maak lijnen dikker.',
    thinWarnPrefix:'Let op:', thinWarnSuffix:'valt onder de minimale 0,5 mm lijndikte — dunne details worden mogelijk niet (wit) geprint. Vergroot het logo of maak lijnen dikker.',
    leWhiteBgRemovedToast:'Witte achtergrond verwijderd',
    leAiProcessing:(p)=>`AI verwerkt… ${p}%`,
    leQuickConvert:'Snel omzetten', leColorReplaceTitle:'Kleur vervangen',
    leColorPickHelp:'Kies de kleur die je wilt vervangen — klik een kleur of gebruik de pipet',
    lePipette:'Pipet', leNoColorPicked:'Nog geen kleur gekozen', leNewColor:'Kies de nieuwe kleur',
    leClickPickColor:'Klik om een kleur te kiezen', leApplyShort:'Pas toe',
    leWhiteBgTitle:'Witte achtergrond verwijderen', leThreshold:'Drempel',
    leWhiteRemoveHelp:'Verwijdert wit overal — ook binnenin letters — met gladde randen. Schuif de drempel hoger als er wit achterblijft.',
    leRemoveWhiteBtn:'Verwijder wit',
    leAiRemoveTitle:"AI-verwijdering (foto's / gekleurde achtergrond)", leAiRemoveBtn:'AI achtergrond verwijderen',
    leOutlineAddTitle:'Outline toevoegen', leThickness:'Dikte (mm)',
    leOutlineHelp:'Wit is standaard voor DTF. De dikte is in millimeters op ware printgrootte.',
    leOutlineApplyBtn:'Outline toepassen', leUpscaleTitle:'Afbeelding opschalen',
    leFactor:'Factor', leSharpen:'Verscherpen', leUpscaleBtn:'Opschalen',
    lePickBelow:'Kies hieronder of gebruik pipet',
    leWhiteRemoved:(p)=>`Wit verwijderd (drempel ${p}%)`,
    leRemovingBg:'Achtergrond verwijderen…', leSharpening:'Randen verscherpen…',
    teLoadAllFonts:'Laad alle fonts', teUploadOwnFont:'Upload eigen font',
    teImportCsv:'Importeer CSV / Excel', teNewLineHint:'(nieuwe regel = nieuw los object)',
    teLocalFontsTitle:'Kies uit de fonts die op deze computer geïnstalleerd zijn (Chrome/Edge)',
    teNoPreview:'Geen preview', tePreviewError:'Preview fout: ',
    navSettings:'Instellingen', navStats:'Statistieken',
    /* ── v2.52: opdracht/editor/teksteditor vertalingen ── */
    leMakeBlackBtn:'Maak zwart', leMakeWhiteBtn:'Maak wit', leToolBgRemove:'BG weg',
    teLetterSpacingL:'Letter spacing ⓘ', teTextBendL:'Tekst buiging ⓘ',
    teLetterSpacingTip:'Extra ruimte tussen de letters, in % van de letterhoogte. Negatief = letters dichter op elkaar.',
    teTextBendTip:'Buigt de tekst langs een boog. Positief = boog omhoog, negatief = boog omlaag. Schuif door naar +360° of -360° om de tekst volledig rond te zetten (cirkel).',
    loadProjectBtn:'Opdracht openen (.gsb)', saveProjectBtn:'Opdracht opslaan', makeTextBtn:'Tekst maken',
    leTitle:'Logo bewerken', leToolColor:'Kleur', leToolOutline:'Outline',
    leChooseTool:'Kies een tool links om het logo te bewerken',
    leReset:'Reset', leCancel:'Annuleren', leApply:'Toepassen',
    leColorReplaced:'Kleur vervangen', leMadeBlack:'Logo zwart gemaakt', leMadeWhite:'Logo wit gemaakt',
    leCtQuestion:'Wat wil je doen?', leCtQuickTitle:'Hele logo zwart of wit', leCtQuickDesc:'Eén klik, alle kleuren in één keer',
    leCtReplaceTitle:'Een kleur vervangen', leCtReplaceDesc:'Bijv. overal rood wordt blauw',
    leCtPartsTitle:'Losse delen kleuren', leCtPartsDesc:'Klik delen aan en geef ze een kleur',
    leCtHomeHint:'Je kiest eerst wat je wilt. Daarna zie je alleen de knoppen die daarbij horen.', leCtBack:'← Andere keuze',
    leCtApplyHint:'Het voorbeeld laat direct het resultaat zien. Klik op Toepassen om het op het vel te zetten.',
    leCtWhich:'Welke kleur?', leCtBecomes:'Wordt', leCtReplaceBtn:'Vervang kleur', leCtShiftHint:'Shift = meer delen',
    leCtSmaller:'Kleinere delen', leCtNewColor:'Kies de nieuwe kleur', leCtOwnColor:'Eigen kleur',
    leCtPartsHint:'De kleur komt direct op de geselecteerde delen. Klik op Toepassen om het op het vel te zetten.',
    leCtBadge:'Klik op de delen die je wilt kleuren', leCtSel0:'Nog niets geselecteerd', leCtSel1:'1 deel geselecteerd', leCtSelN:'delen geselecteerd',
    leCtSelectFirst:'Klik eerst een deel aan in het voorbeeld', leCtFromLogo:'Uit dit logo', leCtStandard:'Standaard',
    leToolParts:'Bewerken', lePartsTitle:'Bewerken',
    lePartsHelp:'Klik op een onderdeel om het te selecteren. Shift voegt toe, sleep een kader om meerdere te kiezen. Verwijder wat je niet wilt: het logo wordt daarna strak bijgesneden en op dezelfde plek teruggezet.',
    lePartsUngroup:'Groepen opbreken', lePartsSelectAll:'Alles selecteren', lePartsInvert:'Selectie omkeren',
    lePartsDelete:'Verwijder selectie', lePartsKeep:'Houd alleen selectie',
    lePartsWhiteFound:'Wit achtergrondvlak herkend', lePartsWhiteBtn:'Verwijder wit vlak',
    lePartsUndo:'Ongedaan', lePartsRedo:'Opnieuw', lePartsReset:'Herstel alles',
    lePartsWarn:'Een groep met doorzichtigheid is opgebroken. Overlappende delen kunnen daardoor iets anders mengen. Controleer het resultaat.',
    lePartsUnits:'onderdelen', lePartsSelected:'geselecteerd', lePartsSizeNow:'Formaat nu', lePartsSizeAfter:'na bijsnijden',
    lePartsNothingLeft:'Er blijft niets over', lePartsUngrouped:'Groepen opgebroken: elk onderdeel is los te selecteren',
    lePartsWhiteGone:'Wit achtergrondvlak verwijderd', lePartsLocked:'Pas eerst de bewerking toe of herstel hem',
    lePartsApplied:'Bewerking toegepast, logo strak bijgesneden (Ctrl+Z maakt ongedaan)',
    lePartsOutlineFirst:'Pas eerst de outline toe of zet hem op 0, daarna kun je onderdelen bewerken',
    lePartsNoSrc:'Geen vectorbron beschikbaar voor dit logo', lePartsParseFail:'Dit logo kan niet in onderdelen worden opgedeeld',
    leResetDone:'Reset naar origineel', leUpdated:'Logo bijgewerkt', leOutlineApplied:'Outline toegepast — vector behouden',
    teTitle:'Tekst maken', teTabText:'Tekst', teTabFonts:'Fonts',
    teTabNumbers:'Cijfers', teNumPrefix:'Prefix \u24d8', teNumFrom:'Van \u24d8', teNumTo:'Tot en met', teNumSuffix:'Suffix \u24d8', teNumStep:'Stap',
    teNumPrefixTip:'Tekst die vóór elk cijfer komt, bijvoorbeeld 27- of NR. Laat leeg als je alleen cijfers wilt.',
    teNumFromTip:'Eerste cijfer van de reeks. Typ 001 voor voorloopnullen (001, 002 … 1000), of 1 voor 1, 2, 3 …',
    teNumSuffixTip:'Tekst die ná elk cijfer komt, bijvoorbeeld een letter (A) of /25. Laat leeg als je het niet nodig hebt.',
    teAddNumbers:'Cijfers toevoegen aan vel',
    teFont:'Lettertype', teSearchFont:'Zoek lettertype…', teChooseFont:'Kies een lettertype…',
    teColorMode:'Kleurmodus', teTextColor:'Tekstkleur', teOutlineColor:'Outline kleur', teOutlineWidth:'Outline dikte (mm)',
    teFontHeight:'Font hoogte', teFontWidth:'Font breedte', teSizePer:'Afmeting per', teStyle:'Stijl',
    teLetterSpacing:'Letter spacing', teTextBend:'Tekst buiging', teText:'Tekst',
    teTypeAbove:'Typ hieronder je tekst', teFontsInJob:'Fonts in deze opdracht', teNoTexts:'Nog geen teksten op het vel',
    teBold:'Vet', teItalic:'Cursief', teUnderline:'Onderstreept', teUppercase:'Hoofdletters',
    teAddToSheet:'Tekst toevoegen aan vel', teUpdateText:'Tekst bijwerken',
    teChooseFontPreview:'Kies een lettertype om preview te zien', teChooseFontShort:'Kies een lettertype',
    /* ── v2.51: voorheen hardcoded strings ── */
    rowDupNewLogo:'Dupliceer als nieuw logo (bijv. voor een 2e kleur)',
    dupSuffix:'kopie',
    dupNeedsPlaced:'Plaats eerst minimaal één exemplaar op het vel om te kunnen dupliceren.',
    toastLogoDuplicated:(n)=>`Logo gedupliceerd als "${n}" — pas nu bijv. de kleur aan`,
    editLogo:'Logo bewerken', editText:'Tekst bewerken',
    toastEpsFailed:(m)=>`EPS conversie mislukt: ${m}. Probeer het bestand als PDF of AI op te slaan.`,
    toastPdfjsMissing:'PDF.js niet geladen — kan PDF/AI niet openen.',
    toastPdfRasterFallback:'PDF opgeslagen als 300 DPI raster (vector embedding mislukt — zie console)',
    toastPdfRaster:'PDF opgeslagen (300 DPI raster)',
    toastPdfExportFailed:(m)=>`PDF export mislukt: ${m}`,
    toastProjectSavedFile:'Project opgeslagen als bestand',
    toastInvalidProject:'Ongeldig projectbestand',
    toastFileReadError:(m)=>`Kan bestand niet lezen: ${m}`,
    toastLocalFontsUnsupported:'Deze browser ondersteunt lokale fonts niet — gebruik Chrome of Edge, of upload een .ttf',
    toastLocalFontsDenied:'Geen toegang tot lokale fonts — toestemming geweigerd of niet ondersteund',
    toastTextConvertFailed:'Tekst kon niet worden omgezet',
    toastTextConvertNone:'Geen tekst kon worden omgezet — controleer het lettertype',
    toastNoPlayersFound:'Geen spelers gevonden in bestand',
    toastExcelReadError:'Fout bij lezen Excel bestand',
    toastProjectSaved:'Project opgeslagen',
    toastPwMismatch:'De wachtwoorden komen niet overeen',
    toastPwChangeFailed:(m)=>`Wachtwoord wijzigen mislukt: ${m}`,
    toastProfileSaved:'Profiel opgeslagen',
    toastRoleChangeFailed:(m)=>`Rol wijzigen mislukt: ${m}`,
    toastSetFailed:(m)=>`Instellen mislukt: ${m}`,
    toastDeleteFailed:(m)=>`Verwijderen mislukt: ${m}`,
    toastAccountDeleted:'Account verwijderd',
    toastSettingSaved:'Instelling opgeslagen',
    toastLogoReadFailed:(m)=>`Logo kon niet worden gelezen: ${m}`,
    toastLogoSaveFailed:(m)=>`Opslaan mislukt: ${m} — probeer een kleiner bestand`,
    toastProofLogoSaved:'Drukproef-logo opgeslagen — wordt gebruikt in je volgende drukproef',
    toastOwnLogoRemoved:'Eigen logo verwijderd — TPS-logo wordt gebruikt',
    appTitle:'Gang Sheet Builder', appSubtitle:'Transferpersshop · 300 DPI print-ready',
    projectTitleLabel:'Opdracht naam', projectTitlePlaceholder:"Bijv. borstlogo's bedrijf X",
    clear:'Leegmaken', clearSheet:'Vel leegmaken',
    step1:'Kies vel formaat', step2:"Upload logo's of maak tekst", step3:"Logo's bewerken", step4:"Logo's bewerken",
    sheetFormat:'Vel formaat',
    dropTitle:'Klik of sleep hier', dropHint:'SVG, AI, PDF, EPS, PNG, JPG', dropMax:'Max. 50 MB',
    uploadTip:'Gebruik vectorbestanden (SVG, AI, PDF) of PNGs met transparante achtergrond van minimaal 300 dpi voor de scherpste prints.',
    uploadTipLink:'Bekijk onze tips',
    loadingVector:'Vector wordt verwerkt…', logoAdded:'toegevoegd',
    unsupportedFile:'Bestandstype niet ondersteund',
    unitLabel:'Meeteenheid',
    layoutGapLabel:"Indeling & tussenruimte",
    gapLabel:"Tussenruimte tussen logo's",
    gapHelp:"Bepaal de tussenruimte tussen de logo's voor het knippen/snijden van de transfers.",
    bgLabel:'Vel-achtergrond (alleen preview)',
    bgHelp:"Witte logo's zie je het best op checkered of grijs. De export blijft transparant.",
    bgRemove:'Verwijder witte achtergrond',
    thresholdLabel:'Drempelwaarde',
    thresholdHelp:'Lager = meer lichte pixels weg. Hoger = alleen puur wit.',
    bgAi:'AI achtergrond verwijderen',
    fillSheet:'Vel vullen met logo',
    fillHelp:'Selecteer een logo om witverwijdering te gebruiken. "Vel vullen" en "Vel leegmaken" staan boven het vel.',
    selectedTitle:'Geselecteerde logo',
    infoSheet:'Vel', infoUsed:'Gebruikt',
    selected:'Geselecteerde logo',
    selectEmpty:'Klik op een logo om te bewerken.',
    allLogos:"Geüploade logo's",
    listEmpty:'Nog niets geüpload.',
    summaryTitle:'Samenvatting',
    sumUnique:"Unieke logo's",
    sumTotal:'Totaal aantal kopieën',
    sumUsage:'Gebruik van vel',
    sumDpi:'Print kwaliteit (DPI)',
    sumSheets:'Aantal vellen',
    sumColor:'Kleurruimte',
    exportBtn:'Download print-ready PDF',
    exportBgBtn:'Download drukproef',
    close:'Sluiten',
    zoomFit:'Passend', zoomHint:'Sneltoetsen: +, −, 0',
    width:'Breedte', height:'Hoogte', rotation:'Rotatie', logoSize:'Afmeting logo', actions:'Acties', ratioLock:'Verhouding vergrendelen', ratioUnlock:'Verhouding ontgrendelen',
    sectionTransform:'Transformatie', sectionAppearance:'Uiterlijk', sectionLayout:'Indeling', sectionInfo:'Info',
    dpiAt:'Resolutie bij deze grootte',
    quality:'Kwaliteit',
    dpiHint:'DPI is de scherpte van de print. 300 DPI of hoger geeft een scherpe print. Hoe lager de DPI, hoe waziger het logo op het eindproduct.',
    tbRotate:'↻ 90°', tbFlip:'⇆ spiegel', tbDup:'⧉ dupliceer', tbDel:'✕ verwijder',
    colorsLabel:'Kleuren',
    colorClickToChange:'Klik op een kleur om te wijzigen',
    colorTint:'Tint/overlay kleur',
    colorApplyTint:'Tint toepassen',
    colorRemoveTint:'Tint verwijderen',
    colorChanged:'Kleur gewijzigd',
    colorNoColors:'Geen bewerkbare kleuren gevonden',
    colorApply:'Kleur toepassen',
    colorMakeWhite:'Maak logo wit',
    colorMakeBlack:'Maak logo zwart',
    colorMadeMono:'Logo omgezet',
    rollWidth:'Breedte', rollLength:'Kies lengte', lengthUnit:'meter',
    sumLength:'Formaat',
    priceTitle:'Prijsindicatie', sumPricePerM:'Prijs per meter (excl. btw)', sumPriceEx:'Totaal excl. btw', sumPriceInc:'Totaal incl. btw',
    sumPriceNote:'Indicatie op basis van de staffelprijs van Premium DTF Transfer 55 x 100 cm, per hele meter, 21% btw. Verzendkosten niet inbegrepen.',
    sumPriceHint:(m,p)=>`Nog ${m} m erbij: ${p} per meter`,
    rollTooShort:'Vel kan niet korter dan de geplaatste logo\'s. Verwijder eerst logo\'s onderaan.',
    rollAutoExtended:'Vel automatisch verlengd',
    formatTooSmall:'Logo\'s passen niet op dit formaat. Verwijder eerst logo\'s.',
    sheetLabel:'Vel', addSheet:'+ Nieuw vel',
    sizeTooLarge:'Logo te groot om te tilen op dit vel',
    importScaledDown:(n,pct)=>`${n} is groter dan het vel en is verkleind naar ${pct}% zodat het past`,
    autoRotatedToFit:'Logo is automatisch 90° gedraaid om op het vel te passen',
    autoScaledToFit:'Logo 90° gedraaid en een klein beetje verkleind zodat het op het vel past',
    dupRepacked:'Indeling automatisch aangepast zodat alles op het vel past',
    noRoomOnSheet:'Geen plek meer op dit vel, ook niet na opnieuw indelen',
    overlapWarn:"Logo's mogen niet overlappen. Positie is teruggezet.",
    manualModeStep:'Indeling modus',
    manualModeLabel:'Handmatige indeling',
    manualModeHelp:'Schakel automatische indeling uit. Logo\'s kunnen vrij gesleept, overlapt en 360° gedraaid worden.',
    manualModeOn:'Handmatige indeling ingeschakeld',
    manualModeOff:'Automatische indeling hersteld',
    manualModeConfirm:'Terug naar automatische indeling? Dit optimaliseert de indeling en overschrijft je handmatige layout.',
    manualModeOptimizeWarn:'Indeling optimaliseren schakelt handmatige modus uit.',
    smallDetailWarn:'Let op: dit logo bevat details kleiner dan 0.4 mm bij deze grootte. Zeer fijne details kunnen verloren gaan in de print.',
    embeddedRasterWarn:'Dit vectorbestand bevat een ingesloten afbeelding (raster). De printkwaliteit hangt af van de resolutie van die afbeelding.',
    embeddedRasterHint:'Dit vectorbestand bevat een ingesloten afbeelding. De DPI is gebaseerd op die afbeelding, niet op het vectorbestand zelf.',
    lowDpiWarn:'Het geüploade logo heeft een lage resolutie',
    lowDpiMore:'Upload een betere resolutie of vector bestand — of gebruik Logo bewerken → Upscale om de resolutie te verhogen.',
    lowDpiDismiss:'Ik begrijp het',
    pdfGenerating:'PDF wordt aangemaakt…',
    pdfSaved:'opgeslagen · 300 DPI',
    addLogoFirst:'Voeg eerst een logo toe',
    ratioOffFound:'Logo uit verhouding',
    ratioOffBody:n=> n===1 ? 'Dit logo is uitgerekt of ingedrukt en komt zo in de export:' : `${n} logo's zijn uitgerekt of ingedrukt en komen zo in de export:`,
    ratioOffHint:'Herstellen: klik het logo aan en typ de breedte of hoogte opnieuw in, met het slotje dicht.',
    lowResFound:'Lage resolutie gevonden',
    lowResBody:'logo(s) zijn onder 300 DPI en kunnen wazig printen. Toch exporteren?',
    lowResOk:'Toch exporteren',
    cancel:'Annuleren', ok:'Ja, doorgaan',
    selectImageFirst:'Selecteer eerst een afbeelding',
    bgRemoved:'Witte achtergrond verwijderd',
    bgAiTitle:'AI achtergrond verwijderen',
    bgAiBody:"Deze functie gebruikt remove.bg of een vergelijkbare AI-service voor foto's en complexere afbeeldingen. In de productieversie koppel je hier een API-key. In deze demo is de AI-knop uitgeschakeld — gebruik de browser-versie hierboven voor platte witte achtergronden.",
    purgeBtn:"Alle logo's definitief verwijderen", purgeTitle:"Logo's definitief verwijderen",
    purgeBody:"Alle logo's verdwijnen definitief uit deze lijst en uit het geheugen van de app. Je kunt ze daarna niet meer opnieuw op het vel plaatsen of via ongedaan maken terughalen; upload ze dan opnieuw.",
    purgeDone:(n)=>`${n} logo's definitief verwijderd`,
    clearTitle:'Leegmaken',
    clearBody:"Weet je zeker dat je het hele vel wilt leegmaken? Alle logo's worden verwijderd.",
    clearDone:'Vel leeggemaakt',
    fillTitle:'Vul hele blad',
    fillBody:(sheet,name,gap)=>`Het vel (${sheet}) vullen met kopieën van "${name}"? Tussenruimte: ${gap} mm. Als het beter past wordt het logo automatisch 90° gedraaid.`,
    fillDone:(n,cols,rows,rot)=>`${n} kopieën geplaatst · ${cols}×${rows}${rot?' · 90° gedraaid':''}`,
    noFillActive:'Geen fill template actief',
    logoGone:'Bronlogo niet meer aanwezig — upload opnieuw',
    copies:'stuks', logos:"logo's", logo:'logo',
    removeSheet:'Vel verwijderen?',
    removeSheetBody:"Alle logo's op dit vel gaan verloren.",
    repackDone:'Indeling bijgewerkt met nieuwe tussenruimte',
    spillToNew:(n)=>`Geen plek meer — automatisch verplaatst naar vel ${n}`,
    sheetFullNoSpill:'Geen plek meer op dit vel (niet-multi modus)',
    rot0:'0°', rot90:'90°', rot180:'180°', rot270:'270°', rotReset:'reset',
    infoTitle:'Productie-informatie',
    infoTipDetail:'Minimale detailgrootte',
    infoTipDetailBody:'Details kleiner dan 0,4 mm (1 pt) kunnen wegvallen tijdens productie. Houd hier rekening mee bij kleine teksten, dunne lijnen en fijne patronen.',
    infoTipVector:'Vector boven raster',
    infoTipVectorBody:'Gebruik bij voorkeur vectorbestanden (SVG, AI, PDF). Deze zijn schaalbaar zonder kwaliteitsverlies. PNG en JPG zijn rasterbestanden — hoe groter je ze maakt, hoe lager de DPI en hoe waziger de print.',
    infoTipDpi:'Resolutie (DPI)',
    infoTipDpiBody:'DPI (dots per inch) bepaalt de scherpte van je print. Alleen relevant voor rasterbestanden (PNG, JPG) — vectorbestanden zijn altijd scherp.',
    infoTipBg:'Transparante achtergrond',
    infoTipBgBody:'Gebruik PNGs met transparante achtergrond. Een witte achtergrond wordt meegeprint als wit vlak rondom je logo. De "Verwijder witte achtergrond" functie kan helpen, maar een echt transparant bronbestand is altijd beter.',
    tourSkip:'Sluiten', tourNext:'Volgende', tourFinish:'Afronden',
    tourStepProjectTitle:'Opdracht naam',
    tourStepProjectBody:'Geef je transfer een naam. Deze verschijnt onderaan elke pagina van de PDF samen met Transferpersshop en de datum.',
    tourStep1Title:'Kies vel formaat',
    tourStep1Body:'Selecteer het formaat van je vel. 55×100 DTF is het standaard formaat voor DTF-rollen en ondersteunt automatisch meerdere vellen.',
    tourStep2Title:"Upload logo's of maak tekst",
    tourStep2Body:'Sleep je bestanden hierheen of klik om te uploaden. Vectorbestanden (SVG, AI, PDF) geven de scherpste resultaten. PNGs met transparante achtergrond op minimaal 300 DPI zijn ook uitstekend. Gebruik de Tekst maken knop om teksten direct aan te maken.',
    tourStep3Title:"Logo's bewerken",
    tourStep3Body:'Pas de tussenruimte aan, verwijder witte achtergronden en stel de drempelwaarde in. Selecteer een logo op het vel om het te roteren, schalen of dupliceren.',
    tourStep4Title:'Vel vullen',
    tourStep4Body:'Selecteer een logo en klik "Vel vullen met logo" om het vel automatisch zo vol mogelijk te vullen. De tool draait logo\'s als dat meer kopieën oplevert.',
    tourStep5Title:'Samenvatting & export',
    tourStep5Body:'Bekijk het totaal aantal kopieën, velgebruik en DPI-status. Klik "Download print-ready PDF" voor een 300 DPI transparante PDF, of "Download drukproef" voor een proef met achtergrond, maatvoering en footer om naar je klant te sturen. Met "Opdracht opslaan" bewaar je je werk in je account; via "Opdracht openen" laad je een eerder opgeslagen opdracht weer in.',
    tourStep6Title:'Eenheid & achtergrond',
    tourStep6Body:'Wissel hier tussen mm en cm als maateenheid. Kies een vel-achtergrond (wit, grijs of geruit) om je logo\'s beter te zien — de export blijft altijd transparant.',
    tourStepZoomTitle:'Zoom & velknoppen',
    tourStepZoomBody:'Zoom in en uit op je vel met de knoppen of sneltoetsen (+, −, 0). Hier vind je ook "Vel vullen" om het vel automatisch vol te pakken en "Vel leegmaken" om opnieuw te beginnen.',
    tourStepSelTitle:'Geselecteerde logo',
    tourStepSelBody:'Klik op een logo op het vel om het hier te bewerken. Pas de afmeting, rotatie en kleuren aan, of dupliceer en verwijder het logo.',
    tourStepLayoutGapTitle:'Indeling & tussenruimte',
    tourStepLayoutGapBody:'Stel de afstand tussen logo\'s in en schakel optioneel over naar handmatige indeling. Bij handmatige indeling kunnen logo\'s vrij gesleept, overlapt en 360° gedraaid worden.',
    tourStepListTitle:"Geüploade logo's",
    tourStepListBody:'Overzicht van al je geüploade logo\'s met het totale aantal kopieën over alle vellen. Gebruik de +/− knoppen of typ een aantal om snel kopieën toe te voegen of te verwijderen.',
    undoBtn:'Ongedaan maken', redoBtn:'Herhalen',
    projectSave:'Project opslaan', projectLoad:'Project laden',
    shortcutsBtn:'⌨ Sneltoetsen', shortcutsTitle:'Sneltoetsen',
    shortcutsBody:'Ctrl+Z: Ongedaan · Ctrl+Shift+Z: Herhalen · Ctrl+C / Ctrl+V: Kopiëren / plakken · Ctrl+D: Dupliceer · Ctrl+G: Groeperen · Ctrl+Shift+G: De-groeperen · Delete: Verwijder · Pijltoetsen: Verschuif · +/−: Zoom · 0: Passend · Ctrl+A: Alle selecteren',
    optimizeLayout:'Optimaliseer indeling', optimizeDone:'Indeling geoptimaliseerd',
    groupLogos:'Groeperen', ungroupLogos:'De-groeperen', groupOf:n=>`Groep van ${n} logo's`,
    groupHint:'Dubbelklik op een logo om het los te bewerken', groupNeedTwo:"Selecteer eerst minstens 2 logo's (Shift+klik of sleep een kader)",
    groupDone:n=>`${n} logo's gegroepeerd`, ungroupDone:'Logo\'s gedegroepeerd',
    ctxCopy:'Kopiëren', ctxCut:'Knippen', ctxPaste:'Plakken', ctxDuplicate:'Dupliceren', ctxDelete:'Verwijderen', ctxEdit:'Logo bewerken',
    clipCopied:n=>n>1?`${n} logo's gekopieerd`:'Logo gekopieerd', clipPasted:n=>n>1?`${n} logo's geplakt`:'Logo geplakt',
    selectMultiple:'Meerdere geselecteerd', deleteMultiple:'Verwijder alles', duplicateMultiple:'Dupliceer alles', rotateMultiple:'Roteer alles 90°',
    alignLeft:'Links', alignCenterH:'Centreer H', alignRight:'Rechts',
    alignTop:'Boven', alignCenterV:'Centreer V', alignBottom:'Onder',
    distributeH:'Verdeel H', distributeV:'Verdeel V',
    alignLabel:'Uitlijnen t.o.v. selectie',
    alignCanvasLabel:'Uitlijnen op vel',
    printPreview:'Preview', previewTitle:'Print preview',
  },
  en: {
    /* ── v2.53: complete editor translations ── */
    whiteWarnSuffix:'contains a large white area that will be printed as white ink. Intended? If not: open the logo editor and use \'Remove white\'.',
    /* ── v2.56.4: grouped warnings ── */
    warnGroupThinPrefix:(n)=>`${n} logos fall`, warnGroupWhitePrefix:(n)=>`${n} logos contain`,
    warnGroupThinSuffix:'below the minimum 0.5 mm line width — thin details may not print (in white). Enlarge the logos or thicken the lines.',
    warnGroupWhiteSuffix:'a large white area that will be printed as white ink. Intended? If not: open the logo editor and use \'Remove white\'.',
    warnShowList:'Show which logos', warnHideList:'Hide list', warnDismiss:'Dismiss warning',
    infoTipThin:'Minimum line width', infoTipThinBody:'Keep lines, letters and details at least 0.5 mm thick at true print size. Below that, the white underbase of the DTF print becomes unreliable. The builder warns automatically when a logo drops below this — enlarge the logo or thicken the lines.',
    thinWarnPrefix:'Warning:', thinWarnSuffix:'falls below the minimum 0.5 mm line width — thin details may not print (in white). Enlarge the logo or thicken the lines.',
    leWhiteBgRemovedToast:'White background removed',
    leAiProcessing:(p)=>`AI processing… ${p}%`,
    leQuickConvert:'Quick convert', leColorReplaceTitle:'Replace color',
    leColorPickHelp:'Choose the color you want to replace — click a color or use the eyedropper',
    lePipette:'Eyedropper', leNoColorPicked:'No color picked yet', leNewColor:'Choose the new color',
    leClickPickColor:'Click to pick a color', leApplyShort:'Apply',
    leWhiteBgTitle:'Remove white background', leThreshold:'Threshold',
    leWhiteRemoveHelp:'Removes white everywhere — including inside letters — with smooth edges. Raise the threshold if white remains.',
    leRemoveWhiteBtn:'Remove white',
    leAiRemoveTitle:'AI removal (photos / colored background)', leAiRemoveBtn:'AI remove background',
    leOutlineAddTitle:'Add outline', leThickness:'Width (mm)',
    leOutlineHelp:'White is the default for DTF. The width is in millimeters at true print size.',
    leOutlineApplyBtn:'Apply outline', leUpscaleTitle:'Upscale image',
    leFactor:'Factor', leSharpen:'Sharpen', leUpscaleBtn:'Upscale',
    lePickBelow:'Pick below or use the eyedropper',
    leWhiteRemoved:(p)=>`White removed (threshold ${p}%)`,
    leRemovingBg:'Removing background…', leSharpening:'Sharpening edges…',
    teLoadAllFonts:'Load all fonts', teUploadOwnFont:'Upload custom font',
    teImportCsv:'Import CSV / Excel', teNewLineHint:'(new line = new separate object)',
    teLocalFontsTitle:'Choose from the fonts installed on this computer (Chrome/Edge)',
    teNoPreview:'No preview', tePreviewError:'Preview error: ',
    navSettings:'Settings', navStats:'Statistics',
    /* ── v2.52: project/editor/text editor translations ── */
    leMakeBlackBtn:'Make black', leMakeWhiteBtn:'Make white', leToolBgRemove:'Remove BG',
    teLetterSpacingL:'Letter spacing ⓘ', teTextBendL:'Text bend ⓘ',
    teLetterSpacingTip:'Extra space between letters, as % of the letter height. Negative = letters closer together.',
    teTextBendTip:'Bends the text along an arc. Positive = arc up, negative = arc down. Slide to +360° or -360° to set the text in a full circle.',
    loadProjectBtn:'Load project (.gsb)', saveProjectBtn:'Save project', makeTextBtn:'Add text',
    leTitle:'Edit logo', leToolColor:'Color', leToolOutline:'Outline',
    leChooseTool:'Choose a tool from the menu to edit the logo',
    leReset:'Reset', leCancel:'Cancel', leApply:'Save',
    leColorReplaced:'Color replaced', leMadeBlack:'Logo made black', leMadeWhite:'Logo made white',
    leCtQuestion:'What do you want to do?', leCtQuickTitle:'Whole logo black or white', leCtQuickDesc:'One click, all colours at once',
    leCtReplaceTitle:'Replace a colour', leCtReplaceDesc:'E.g. all red becomes blue',
    leCtPartsTitle:'Colour separate parts', leCtPartsDesc:'Click parts and give them a colour',
    leCtHomeHint:'Pick what you want first. After that you only see the buttons for that task.', leCtBack:'← Other choice',
    leCtApplyHint:'The preview shows the result right away. Click Apply to put it on the sheet.',
    leCtWhich:'Which colour?', leCtBecomes:'Becomes', leCtReplaceBtn:'Replace colour', leCtShiftHint:'Shift = more parts',
    leCtSmaller:'Smaller parts', leCtNewColor:'Choose the new colour', leCtOwnColor:'Custom colour',
    leCtPartsHint:'The colour is applied to the selected parts right away. Click Apply to put it on the sheet.',
    leCtBadge:'Click the parts you want to colour', leCtSel0:'Nothing selected yet', leCtSel1:'1 part selected', leCtSelN:'parts selected',
    leCtSelectFirst:'Click a part in the preview first', leCtFromLogo:'From this logo', leCtStandard:'Standard',
    leToolParts:'Edit', lePartsTitle:'Edit',
    lePartsHelp:'Click a part to select it. Shift adds, drag a box to pick several. Delete what you do not want: the logo is then cropped tightly and put back in the same place.',
    lePartsUngroup:'Ungroup', lePartsSelectAll:'Select all', lePartsInvert:'Invert selection',
    lePartsDelete:'Delete selection', lePartsKeep:'Keep selection only',
    lePartsWhiteFound:'White background shape found', lePartsWhiteBtn:'Remove white shape',
    lePartsUndo:'Undo', lePartsRedo:'Redo', lePartsReset:'Restore all',
    lePartsWarn:'A group with transparency was split up. Overlapping parts may blend slightly differently. Please check the result.',
    lePartsUnits:'parts', lePartsSelected:'selected', lePartsSizeNow:'Size now', lePartsSizeAfter:'after cropping',
    lePartsNothingLeft:'Nothing would be left', lePartsUngrouped:'Groups split up: every part can be selected on its own',
    lePartsWhiteGone:'White background shape removed', lePartsLocked:'Apply or restore the edit first',
    lePartsApplied:'Edit applied, logo cropped tightly (Ctrl+Z undoes this)',
    lePartsOutlineFirst:'Apply the outline first or set it to 0, then you can edit parts',
    lePartsNoSrc:'No vector source available for this logo', lePartsParseFail:'This logo cannot be split into parts',
    leResetDone:'Reset to original', leUpdated:'Logo updated', leOutlineApplied:'Outline applied — vector preserved',
    teTitle:'Add text', teTabText:'Text', teTabFonts:'Fonts',
    teTabNumbers:'Numbers', teNumPrefix:'Prefix \u24d8', teNumFrom:'From \u24d8', teNumTo:'Up to and including', teNumSuffix:'Suffix \u24d8', teNumStep:'Step',
    teNumPrefixTip:'Text placed before every number, for example 27- or NO. Leave empty if you only want numbers.',
    teNumFromTip:'First number of the series. Type 001 for leading zeros (001, 002 … 1000), or 1 for 1, 2, 3 …',
    teNumSuffixTip:'Text placed after every number, for example a letter (A) or /25. Leave empty if you do not need it.',
    teAddNumbers:'Add numbers to sheet',
    teFont:'Font', teSearchFont:'Search font…', teChooseFont:'Choose a font…',
    teColorMode:'Color mode', teTextColor:'Text color', teOutlineColor:'Outline color', teOutlineWidth:'Outline width (mm)',
    teFontHeight:'Font height', teFontWidth:'Font width', teSizePer:'Size based on', teStyle:'Style',
    teLetterSpacing:'Letter spacing', teTextBend:'Text bend', teText:'Text',
    teTypeAbove:'Type your text below', teFontsInJob:'Fonts in this project', teNoTexts:'No texts on the sheet yet',
    teBold:'Bold', teItalic:'Italic', teUnderline:'Underlined', teUppercase:'Uppercase',
    teAddToSheet:'Add text to sheet', teUpdateText:'Update text',
    teChooseFontPreview:'Choose a font to see a preview', teChooseFontShort:'Choose a font',
    /* ── v2.51: previously hardcoded strings ── */
    rowDupNewLogo:'Duplicate as new logo (e.g. for a 2nd color)',
    dupSuffix:'copy',
    dupNeedsPlaced:'Place at least one copy on the sheet first to duplicate.',
    toastLogoDuplicated:(n)=>`Logo duplicated as "${n}" — now adjust the color, for example`,
    editLogo:'Edit logo', editText:'Edit text',
    toastEpsFailed:(m)=>`EPS conversion failed: ${m}. Try saving the file as PDF or AI.`,
    toastPdfjsMissing:'PDF.js not loaded — cannot open PDF/AI.',
    toastPdfRasterFallback:'PDF saved as 300 DPI raster (vector embedding failed — see console)',
    toastPdfRaster:'PDF saved (300 DPI raster)',
    toastPdfExportFailed:(m)=>`PDF export failed: ${m}`,
    toastProjectSavedFile:'Project saved as file',
    toastInvalidProject:'Invalid project file',
    toastFileReadError:(m)=>`Cannot read file: ${m}`,
    toastLocalFontsUnsupported:'This browser does not support local fonts — use Chrome or Edge, or upload a .ttf',
    toastLocalFontsDenied:'No access to local fonts — permission denied or not supported',
    toastTextConvertFailed:'Text could not be converted',
    toastTextConvertNone:'No text could be converted — check the font',
    toastNoPlayersFound:'No players found in file',
    toastExcelReadError:'Error reading Excel file',
    toastProjectSaved:'Project saved',
    toastPwMismatch:'The passwords do not match',
    toastPwChangeFailed:(m)=>`Password change failed: ${m}`,
    toastProfileSaved:'Profile saved',
    toastRoleChangeFailed:(m)=>`Role change failed: ${m}`,
    toastSetFailed:(m)=>`Setting failed: ${m}`,
    toastDeleteFailed:(m)=>`Delete failed: ${m}`,
    toastAccountDeleted:'Account deleted',
    toastSettingSaved:'Setting saved',
    toastLogoReadFailed:(m)=>`Logo could not be read: ${m}`,
    toastLogoSaveFailed:(m)=>`Saving failed: ${m} — try a smaller file`,
    toastProofLogoSaved:'Proof logo saved — it will be used in your next proof',
    toastOwnLogoRemoved:'Custom logo removed — TPS logo will be used',
    appTitle:'Gang Sheet Builder', appSubtitle:'Transferpersshop · 300 DPI print-ready',
    projectTitleLabel:'Project name', projectTitlePlaceholder:'E.g. chest logos company X',
    clear:'Clear', clearSheet:'Clear sheet',
    step1:'Choose sheet format', step2:'Upload logos or create text', step3:'Edit logos', step4:'Edit logos',
    sheetFormat:'Sheet format',
    dropTitle:'Click or drop files', dropHint:'SVG, AI, PDF, EPS, PNG, JPG', dropMax:'Max. 50 MB',
    uploadTip:'Use vector files (SVG, AI, PDF) or PNGs with transparent background of at least 300 dpi for the sharpest prints.',
    uploadTipLink:'View our tips',
    loadingVector:'Processing vector file…', logoAdded:'added',
    unsupportedFile:'File type not supported',
    unitLabel:'Measurement unit',
    layoutGapLabel:'Layout & spacing',
    gapLabel:'Spacing between logos',
    gapHelp:'Set the spacing between logos for cutting/trimming the transfers.',
    bgLabel:'Sheet background (preview only)',
    bgHelp:'White logos show best on checkered or gray. Exports stay transparent.',
    bgRemove:'Remove white background',
    thresholdLabel:'Threshold',
    thresholdHelp:'Lower = more light pixels removed. Higher = only pure white.',
    bgAi:'AI background removal',
    fillSheet:'Fill sheet with logo',
    fillHelp:'Select a logo to use background removal. "Fill sheet" and "Clear sheet" are above the sheet.',
    selectedTitle:'Selected logo',
    infoSheet:'Sheet', infoUsed:'Used',
    selected:'Selected logo',
    selectEmpty:'Click a logo to edit it.',
    allLogos:'Uploaded logos',
    listEmpty:'Nothing uploaded yet.',
    summaryTitle:'Summary',
    sumUnique:'Unique logos',
    sumTotal:'Total copies',
    sumUsage:'Sheet usage',
    sumDpi:'Print quality (DPI)',
    sumSheets:'Number of sheets',
    sumColor:'Color space',
    exportBtn:'Download print-ready PDF',
    exportBgBtn:'Download proof',
    close:'Close',
    zoomFit:'Fit', zoomHint:'Shortcuts: +, −, 0',
    width:'Width', height:'Height', rotation:'Rotation', logoSize:'Logo size', actions:'Actions', ratioLock:'Lock aspect ratio', ratioUnlock:'Unlock aspect ratio',
    sectionTransform:'Transform', sectionAppearance:'Appearance', sectionLayout:'Layout', sectionInfo:'Info',
    dpiAt:'Resolution at this size',
    quality:'Quality',
    dpiHint:'DPI is the sharpness of the print. 300 DPI or higher gives a sharp print. The lower the DPI, the blurrier the logo on the final product.',
    tbRotate:'↻ 90°', tbFlip:'⇆ flip', tbDup:'⧉ duplicate', tbDel:'✕ delete',
    colorsLabel:'Colors',
    colorClickToChange:'Click a color to change it',
    colorTint:'Tint/overlay color',
    colorApplyTint:'Apply tint',
    colorRemoveTint:'Remove tint',
    colorChanged:'Color changed',
    colorNoColors:'No editable colors found',
    colorApply:'Apply color',
    colorMakeWhite:'Make logo white',
    colorMakeBlack:'Make logo black',
    colorMadeMono:'Logo converted',
    rollWidth:'Width', rollLength:'Choose length', lengthUnit:'meters',
    sumLength:'Format',
    priceTitle:'Price estimate', sumPricePerM:'Price per meter (excl. VAT)', sumPriceEx:'Total excl. VAT', sumPriceInc:'Total incl. VAT',
    sumPriceNote:'Estimate based on the volume price of Premium DTF Transfer 55 x 100 cm, per whole meter, 21% VAT. Shipping not included.',
    sumPriceHint:(m,p)=>`${m} m more: ${p} per meter`,
    rollTooShort:'Sheet cannot be shorter than the placed logos. Remove logos at the bottom first.',
    rollAutoExtended:'Sheet automatically extended',
    formatTooSmall:'Logos don\'t fit on this format. Remove logos first.',
    sheetLabel:'Sheet', addSheet:'+ New sheet',
    sizeTooLarge:'Logo too large to tile on this sheet',
    importScaledDown:(n,pct)=>`${n} is larger than the sheet and was reduced to ${pct}% to fit`,
    autoRotatedToFit:'Logo was rotated 90° automatically to fit on the sheet',
    autoScaledToFit:'Logo rotated 90° and reduced very slightly to fit the sheet',
    dupRepacked:'Layout adjusted automatically so everything fits on the sheet',
    noRoomOnSheet:'No room left on this sheet, even after rearranging',
    overlapWarn:'Logos may not overlap. Position has been reverted.',
    manualModeStep:'Layout mode',
    manualModeLabel:'Manual layout',
    manualModeHelp:'Disable automatic layout. Logos can be freely dragged, overlapped and rotated 360°.',
    manualModeOn:'Manual layout enabled',
    manualModeOff:'Automatic layout restored',
    manualModeConfirm:'Switch back to automatic layout? This will optimize the layout and overwrite your manual arrangement.',
    manualModeOptimizeWarn:'Optimizing layout will disable manual mode.',
    smallDetailWarn:'Warning: this logo contains details smaller than 0.4 mm at this size. Very fine details may be lost in print.',
    embeddedRasterWarn:'This vector file contains an embedded image (raster). Print quality depends on the resolution of that image.',
    embeddedRasterHint:'This vector file contains an embedded image. The DPI is based on that image, not the vector file itself.',
    lowDpiWarn:'The uploaded logo has a low resolution',
    lowDpiMore:'Upload a higher resolution or vector file — or use Edit logo → Upscale to increase the resolution.',
    lowDpiDismiss:'I understand',
    pdfGenerating:'Generating PDF…',
    pdfSaved:'saved · 300 DPI',
    addLogoFirst:'Add a logo first',
    ratioOffFound:'Logo out of proportion',
    ratioOffBody:n=> n===1 ? 'This logo is stretched or squeezed and will be exported like that:' : `${n} logos are stretched or squeezed and will be exported like that:`,
    ratioOffHint:'To fix: select the logo and retype its width or height with the lock closed.',
    lowResFound:'Low resolution found',
    lowResBody:'logo(s) are below 300 DPI and may print blurry. Export anyway?',
    lowResOk:'Export anyway',
    cancel:'Cancel', ok:'Yes, continue',
    selectImageFirst:'Select an image first',
    bgRemoved:'White background removed',
    bgAiTitle:'AI background removal',
    bgAiBody:'This uses remove.bg or a similar AI service for photos and complex images. In production you plug in an API key. In this demo the AI button is disabled — use the browser version above for flat white backgrounds.',
    purgeBtn:'Delete all logos permanently', purgeTitle:'Delete logos permanently',
    purgeBody:'All logos are removed from this list and from the app\'s memory for good. You cannot place them on the sheet again or bring them back with undo; upload them again if needed.',
    purgeDone:(n)=>`${n} logo${n===1?'':'s'} permanently deleted`,
    clearTitle:'Clear sheet',
    clearBody:'Clear the whole sheet? All logos will be removed.',
    clearDone:'Sheet cleared',
    fillTitle:'Fill sheet',
    fillBody:(sheet,name,gap)=>`Fill the ${sheet} sheet with copies of "${name}"? Spacing: ${gap} mm. The logo is automatically rotated 90° if that packs better.`,
    fillDone:(n,cols,rows,rot)=>`${n} copies placed · ${cols}×${rows}${rot?' · 90° rotated':''}`,
    noFillActive:'No fill template active',
    logoGone:'Source logo is gone — please upload again',
    copies:'pcs', logos:'logos', logo:'logo',
    removeSheet:'Remove this sheet?',
    removeSheetBody:'All logos on this sheet will be lost.',
    repackDone:'Layout updated with new spacing',
    spillToNew:(n)=>`No space left — automatically moved to sheet ${n}`,
    sheetFullNoSpill:'No space left on this sheet (single-sheet mode)',
    rot0:'0°', rot90:'90°', rot180:'180°', rot270:'270°', rotReset:'reset',
    infoTitle:'Production information',
    infoTipDetail:'Minimum detail size',
    infoTipDetailBody:'Details smaller than 0.4 mm (1 pt) may be lost during production. Keep this in mind for small text, thin lines, and fine patterns.',
    infoTipVector:'Vector over raster',
    infoTipVectorBody:'Use vector files (SVG, AI, PDF) whenever possible. They scale without quality loss. PNG and JPG are raster files — the larger you make them, the lower the DPI and the blurrier the print.',
    infoTipDpi:'Resolution (DPI)',
    infoTipDpiBody:'DPI (dots per inch) determines print sharpness. Only relevant for raster files (PNG, JPG) — vector files are always sharp.',
    infoTipBg:'Transparent background',
    infoTipBgBody:'Use PNGs with transparent backgrounds. A white background will print as a white block around your logo. The "Remove white background" feature can help, but a truly transparent source file is always better.',
    tourSkip:'Close', tourNext:'Next', tourFinish:'Finish',
    tourStepProjectTitle:'Project name',
    tourStepProjectBody:'Give your transfer a name. It appears at the bottom of each PDF page along with Transferpersshop and the date.',
    tourStep1Title:'Choose sheet size',
    tourStep1Body:'Select the format for your sheet. 55×100 DTF is the default format for DTF rolls and supports automatic multi-sheet overflow.',
    tourStep2Title:'Upload logos or create text',
    tourStep2Body:'Drag files here or click to upload. Vector files (SVG, AI, PDF) give the sharpest results. PNGs with transparent backgrounds at 300+ DPI are also excellent. Use the Create text button to generate text directly.',
    tourStep3Title:'Edit logos',
    tourStep3Body:'Adjust spacing, remove white backgrounds, and set the threshold. Select a logo on the sheet to rotate, scale, or duplicate it.',
    tourStep4Title:'Fill sheet',
    tourStep4Body:'Select a logo and click "Fill sheet with logo" to automatically pack the sheet as full as possible. The tool rotates logos if that yields more copies.',
    tourStep5Title:'Summary & export',
    tourStep5Body:'Review total copies, sheet usage, and DPI status. Click "Download print-ready PDF" for a 300 DPI transparent PDF, or "Download proof" for a customer-ready proof with background, dimensions and footer. Use "Save project" to store your work in your account and "Open project" to load a previously saved project.',
    tourStep6Title:'Units & background',
    tourStep6Body:'Switch between mm and cm as your unit of measurement. Choose a sheet background (white, gray, or checkered) to see your logos better — the export always stays transparent.',
    tourStepZoomTitle:'Zoom & sheet buttons',
    tourStepZoomBody:'Zoom in and out on your sheet with the buttons or shortcuts (+, −, 0). Here you\'ll also find "Fill sheet" to auto-pack the sheet and "Clear sheet" to start over.',
    tourStepSelTitle:'Selected logo',
    tourStepSelBody:'Click a logo on the sheet to edit it here. Adjust size, rotation, and colors, or duplicate and delete the logo.',
    tourStepLayoutGapTitle:'Layout & spacing',
    tourStepLayoutGapBody:'Set the distance between logos and optionally switch to manual layout. In manual mode, logos can be freely dragged, overlapped, and rotated 360°.',
    tourStepListTitle:'Uploaded logos',
    tourStepListBody:'Overview of all your uploaded logos with the total number of copies across all sheets. Use the +/− buttons or type a number to quickly add or remove copies.',
    undoBtn:'Undo', redoBtn:'Redo',
    projectSave:'Save project', projectLoad:'Load project',
    shortcutsBtn:'⌨ Shortcuts', shortcutsTitle:'Keyboard Shortcuts',
    shortcutsBody:'Ctrl+Z: Undo · Ctrl+Shift+Z: Redo · Ctrl+C / Ctrl+V: Copy / paste · Ctrl+D: Duplicate · Ctrl+G: Group · Ctrl+Shift+G: Ungroup · Delete: Remove · Arrow keys: Move · +/−: Zoom · 0: Fit · Ctrl+A: Select all',
    optimizeLayout:'Optimize layout', optimizeDone:'Layout optimized',
    groupLogos:'Group', ungroupLogos:'Ungroup', groupOf:n=>`Group of ${n} logos`,
    groupHint:'Double-click a logo to edit it on its own', groupNeedTwo:'Select at least 2 logos first (Shift+click or drag a box)',
    groupDone:n=>`${n} logos grouped`, ungroupDone:'Group removed',
    ctxCopy:'Copy', ctxCut:'Cut', ctxPaste:'Paste', ctxDuplicate:'Duplicate', ctxDelete:'Delete', ctxEdit:'Edit logo',
    clipCopied:n=>n>1?`${n} logos copied`:'Logo copied', clipPasted:n=>n>1?`${n} logos pasted`:'Logo pasted',
    selectMultiple:'Multiple selected', deleteMultiple:'Delete all', duplicateMultiple:'Duplicate all', rotateMultiple:'Rotate all 90°',
    alignLeft:'Left', alignCenterH:'Center H', alignRight:'Right',
    alignTop:'Top', alignCenterV:'Center V', alignBottom:'Bottom',
    distributeH:'Distribute H', distributeV:'Distribute V',
    alignLabel:'Align to selection',
    alignCanvasLabel:'Align to sheet',
    printPreview:'Preview', previewTitle:'Print preview',
  }
};

function t(key, ...args){
  const dict = I18N[state.lang] || I18N.nl;
  const v = dict[key];
  if(typeof v === 'function') return v(...args);
  return v !== undefined ? v : key;
}

/* =========================================================
   CONFIG + STATE
   ========================================================= */
// Sheet format definitions
const SHEET_FORMATS = {
  dtf55: { label: 'DTF 55 cm', w: 550, h: 1000, isDTF: true },
  dtf32: { label: 'DTF 32 cm', w: 320, h: 1000, isDTF: true, roles: ['admin','printer'] },
  a3:    { label: 'A3', w: 297, h: 420, isDTF: false },
  a4:    { label: 'A4', w: 210, h: 297, isDTF: false },
  a5:    { label: 'A5', w: 148, h: 210, isDTF: false },
};

// DTF Roll configuration
// Proof footer SVG (Transferpersshop branding bar) as inline base64 data URI
const PROOF_FOOTER_DATA_URI = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iOTkyLjEzIiBoZWlnaHQ9IjEyOC4xOCIgaWQ9IkRydWtwcm9lZiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiIHZpZXdCb3g9IjAgMCA5OTIuMTMgMTI4LjE4Ij48cmVjdCB3aWR0aD0iOTkyLjEzIiBoZWlnaHQ9IjEyOC4xOCIvPjxnPjxwYXRoIGQ9Ik03MTMuMDgsMjIuNDljLTIyLjM3LDAtNDAuNSwxOC4xMy00MC41LDQwLjVzMTguMTMsNDAuNSw0MC41LDQwLjUsNDAuNS0xOC4xMyw0MC41LTQwLjUtMTguMTMtNDAuNS00MC41LTQwLjVNNzMyLjM2LDUzLjQ0YzAsLjI2LS4yMS40Ny0uNDcuNDdoLTIwLjU2Yy0uMjYsMC0uNDcuMjEtLjQ3LjQ3djI3LjQyYzAsLjI2LjIxLjQ3LjQ3LjQ3aDMuNTJjLjI2LDAsLjQ3LS4yMS40Ny0uNDd2LTIxLjk3YzAtLjI2LjIxLS40Ny40Ny0uNDdoNC43Yy4yNiwwLC40Ny4yMS40Ny40N3YyNy42MWMwLC4yNi0uMjEuNDctLjQ3LjQ3aC0xNC45NGMtLjI2LDAtLjQ3LS4yMS0uNDctLjQ3di0uMjJjMC0uMjYsMC0uNjgsMC0uOTN2LTMzLjU0YzAtLjI2LDAtLjQ3LDAtLjQ3LDAsMCwwLS4yMSwwLS40N3YtMy4wNmMwLS4yNi4yMS0uNDcuNDctLjQ3aDIwLjcyYy4yNiwwLC40Ny0uMjEuNDctLjQ3di0zLjZjMC0uMjYtLjIxLS40Ny0uNDctLjQ3aC0yNi4zNmMtLjI2LDAtLjQ3LjIxLS40Ny40N3Y5LjIyYzAsLjI2LS4yMS40Ny0uNDcuNDdoLTQuN2MtLjI2LDAtLjQ3LS4yMS0uNDctLjQ3di0xNC44NmMwLS4yNi4yMS0uNDcuNDctLjQ3aDM3LjYzYy4yNiwwLC40Ny4yMS40Ny40N3YxNC44OFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNNzcyLjY5LDU3LjA1YzAsLjc2LDAsMS4yOC0uMzUsMS43MS0uMzUuNDMtLjkyLjY0LTEuOTIuNjRzLTEuNTctLjIxLTEuOTItLjY0Yy0uMzUtLjQzLS4zNS0uOTUtLjM1LTEuNzF2LTkuMjFoLTIuMTVjLS44LDAtMS4zNSwwLTEuOC0uMzEtLjQ1LS4yOS0uNjctLjc4LS42Ny0xLjY0cy4yMi0xLjM1LjY3LTEuNjRjLjQ1LS4zMSwxLS4zMSwxLjgtLjMxaDguODRjLjgsMCwxLjM1LDAsMS44LjMxLjQ1LjI5LjY3Ljc4LjY3LDEuNjRzLS4yMiwxLjM1LS42NywxLjY0Yy0uNDUuMzEtMSwuMzEtMS44LjMxaC0yLjE1djkuMjFaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTc4My45NSw1Ny4wNWMwLC43NiwwLDEuMjgtLjMzLDEuNzEtLjMyLjQzLS44Ny42NC0xLjgyLjY0cy0xLjUtLjIxLTEuODItLjY0Yy0uMzItLjQzLS4zMi0uOTUtLjMyLTEuNzF2LTEwLjYxYzAtLjg1LDAtMS44NywxLjYtMi4zNS43Mi0uMjEsMS44LS4zNiwzLjQ3LS4zNiwxLjM3LDAsMi45LjA5LDQuMy43MSwxLjcyLjc2LDIuNzUsMi4xNiwyLjc1LDQuMiwwLDEuOS0uOSwzLjM3LTIuNTUsNC4yNWwzLjQ1LDQuMzRjLjgsMS4wMi4zLDIuMTYtMS44NSwyLjE2LTEuNjUsMC0yLjI3LS42Ni0zLjA1LTEuNzhsLTEuNzItMi40N2MtLjQ1LS42Ni0uOC0xLjMxLS44LTEuMzFoLTEuM3YzLjJaTTc4My45NSw1MC41N3MuMzUuMDIuNy4wMmMxLjg1LDAsMi41Ny0uNjksMi41Ny0xLjcxLDAtMS4xOS0uOTctMS41Ny0yLjI3LTEuNTctLjU1LDAtMSwuMDctMSwuMDd2My4xOFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNODA0Ljk1LDU2LjIyaC01LjU3bC0uNDUsMS4xOWMtLjUyLDEuMzgtMS4xNSwxLjk5LTIuNzIsMS45OS0xLjQyLDAtMS45NS0uNS0xLjk1LTEuMjYsMC0uMjguMDgtLjU5LjI3LTEuMDJsNS4wOS0xMS40OWMuNTItMS4yMSwxLjEyLTEuODUsMi43Mi0xLjg1czIuMTUuNjYsMi42NSwxLjg1bDQuOTIsMTEuNTFjLjE1LjQuMjMuNjkuMjMuOTUsMCwuODYtLjcsMS4zMS0yLjEyLDEuMzEtMS41LDAtMi4wMi0uNS0yLjYtMS45N2wtLjQ3LTEuMjFaTTgwMC42Myw1Mi45NGgzLjFsLTEuNTUtMy45OS0xLjU1LDMuOTlaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTgxNi44Myw1Ni45OGMwLC43NiwwLDEuMjgtLjM1LDEuNzEtLjMzLjQzLS44Ny42NC0xLjg1LjY0cy0xLjUyLS4yMS0xLjg1LS42NGMtLjM1LS40My0uMzUtLjk1LS4zNS0xLjcxdi0xMS42YzAtMS4wMi43Ny0xLjY2LDIuNDUtMS42NnMyLjM3LjY0LDMsMS40Mmw1LjU0LDcuMjF2LTYuMjljMC0uNzYsMC0xLjI4LjM1LTEuNzEuMzMtLjQzLjg3LS42NCwxLjg1LS42NHMxLjUyLjIxLDEuODUuNjRjLjM1LjQzLjM1Ljk1LjM1LDEuNzF2MTEuNjNjMCwxLjE0LS43NywxLjcxLTIuMTIsMS43MXMtMi4wNS0uNTUtMi43LTEuMzVsLTYuMTctNy42NnY2LjZaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTgzOS4yMiw1MC42NGMxLjMuODMsMi40LDIuMDIsMi40LDMuOTYsMCwzLjA0LTIuNzIsNC43OS02LjA0LDQuNzktMS4xNSwwLTIuMy0uMjEtMy40LS42OS0uODUtLjM4LTEuNTctLjg4LTEuNTctMS44M3MuNjUtMi4wOSwxLjgtMi4wOWMxLjA1LDAsMS44NSwxLDMuMiwxLC45LDAsMS40Ny0uNDMsMS40Ny0xLjAyLDAtLjc0LS44Ny0xLjE5LTEuOTUtMS43My0xLjg1LS45My00LjM3LTIuMDQtNC4zNy00LjgyczIuNjItNC43LDUuODQtNC43YzIuMjUsMCw0Ljc0LjksNC43NCwyLjQ3LDAsLjktLjgyLDEuOTktMS45LDEuOTktLjkyLDAtMS44Mi0uODMtMi45NS0uODMtLjc1LDAtMS4yLjM4LTEuMi44MywwLC45NywyLjEyLDEuNSwzLjkyLDIuNjYiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNODQ4Ljc2LDU3LjA1YzAsLjc2LDAsMS4yOC0uMzUsMS43MS0uMzMuNDMtLjkuNjQtMS44Ny42NHMtMS41NS0uMjEtMS44Ny0uNjRjLS4zNS0uNDMtLjM1LS45NS0uMzUtMS43MXYtMTEuMDhjMC0xLjQ3LjU3LTIuMDIsMi4xMi0yLjAyaDUuNTdjLjgsMCwxLjM1LDAsMS44LjMxLjQ1LjI5LjY3Ljc4LjY3LDEuNjRzLS4yMiwxLjM1LS42NywxLjY0Yy0uNDUuMzEtMSwuMzEtMS44LjMxaC0zLjI1djIuMDloMi41N2MuOCwwLDEuMzUsMCwxLjguMjguNDUuMzEuNjcuNzguNjcsMS42MXMtLjIyLDEuMzEtLjY3LDEuNjFjLS40NS4yOS0xLC4yOS0xLjguMjloLTIuNTd2My4zMloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNODYxLjM5LDQ5LjU5aDIuMzVjLjgsMCwxLjM1LDAsMS44LjI5LjQ1LjI4LjY3Ljc0LjY3LDEuNTRzLS4yMiwxLjIzLS42NywxLjUyYy0uNDUuMjgtMSwuMjgtMS44LjI4aC0yLjM1djIuNTRoMy43NWMuOCwwLDEuMzUsMCwxLjguMjguNDUuMjkuNjcuNzQuNjcsMS41NHMtLjIyLDEuMjMtLjY3LDEuNTJjLS40NS4yOS0xLC4yOS0xLjguMjloLTUuOTRjLTEuNTUsMC0yLjEyLS41NC0yLjEyLTIuMDJ2LTExLjNjMC0xLjQ3LjU3LTIuMDIsMi4xMi0yLjAyaDUuNDljLjgsMCwxLjM1LDAsMS44LjI4LjQ1LjI5LjY4Ljc0LjY4LDEuNTRzLS4yMywxLjIzLS42OCwxLjUyYy0uNDUuMjgtMSwuMjgtMS44LjI4aC0zLjN2MS45WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik04NzQuOCw1Ny4wNWMwLC43NiwwLDEuMjgtLjMyLDEuNzEtLjMyLjQzLS44Ny42NC0xLjgyLjY0cy0xLjUtLjIxLTEuODItLjY0Yy0uMzItLjQzLS4zMi0uOTUtLjMyLTEuNzF2LTEwLjYxYzAtLjg1LDAtMS44NywxLjYtMi4zNS43Mi0uMjEsMS44LS4zNiwzLjQ3LS4zNiwxLjM3LDAsMi45LjA5LDQuMy43MSwxLjcyLjc2LDIuNzUsMi4xNiwyLjc1LDQuMiwwLDEuOS0uOSwzLjM3LTIuNTUsNC4yNWwzLjQ1LDQuMzRjLjgsMS4wMi4zLDIuMTYtMS44NSwyLjE2LTEuNjUsMC0yLjI3LS42Ni0zLjA1LTEuNzhsLTEuNzItMi40N2MtLjQ1LS42Ni0uOC0xLjMxLS44LTEuMzFoLTEuM3YzLjJaTTg3NC44LDUwLjU3cy4zNS4wMi43LjAyYzEuODUsMCwyLjU3LS42OSwyLjU3LTEuNzEsMC0xLjE5LS45Ny0xLjU3LTIuMjctMS41Ny0uNTUsMC0xLC4wNy0xLC4wN3YzLjE4WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik04OTEuNzUsNTQuMjVjLS40NSwwLS44My0uMDItLjgzLS4wMnYyLjgyYzAsLjc2LDAsMS4yOC0uMzUsMS43MS0uMzMuNDMtLjkuNjQtMS44Ny42NHMtMS41NS0uMjEtMS44Ny0uNjRjLS4zNS0uNDMtLjM1LS45NS0uMzUtMS43MXYtMTAuNjNjMC0uODUsMC0xLjc4LDEuNDItMi4yOC43Mi0uMjYsMS45LS40LDMuNC0uNCwxLjYyLDAsMy41NC4xNyw1LjA5LDEuMDcsMS40NS44NSwyLjMyLDIuMTgsMi4zMiw0LjExLDAsMy41Ni0zLDUuMzQtNi45Nyw1LjM0TTg5MC45Miw1MC45NXMuMy4wNS43LjA1YzEuMzcsMCwyLjU1LS41MiwyLjU1LTEuODcsMC0xLjIzLTEtMS44LTIuNDUtMS44LS40MiwwLS44LjA1LS44LjA1djMuNThaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTkwNS41Myw0OS41OWgyLjM1Yy44LDAsMS4zNSwwLDEuOC4yOS40NS4yOC42Ny43NC42NywxLjU0cy0uMjIsMS4yMy0uNjcsMS41MmMtLjQ1LjI4LTEsLjI4LTEuOC4yOGgtMi4zNXYyLjU0aDMuNzRjLjgsMCwxLjM1LDAsMS44LjI4LjQ1LjI5LjY3Ljc0LjY3LDEuNTRzLS4yMiwxLjIzLS42NywxLjUyYy0uNDUuMjktMSwuMjktMS44LjI5aC01Ljk0Yy0xLjU1LDAtMi4xMi0uNTQtMi4xMi0yLjAydi0xMS4zYzAtMS40Ny41Ny0yLjAyLDIuMTItMi4wMmg1LjQ5Yy44LDAsMS4zNSwwLDEuOC4yOC40NS4yOS42OC43NC42OCwxLjU0cy0uMjMsMS4yMy0uNjgsMS41MmMtLjQ1LjI4LTEsLjI4LTEuOC4yOGgtMy4zdjEuOVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNOTE4Ljk0LDU3LjA1YzAsLjc2LDAsMS4yOC0uMzMsMS43MS0uMzIuNDMtLjg3LjY0LTEuODIuNjRzLTEuNS0uMjEtMS44Mi0uNjRjLS4zMi0uNDMtLjMyLS45NS0uMzItMS43MXYtMTAuNjFjMC0uODUsMC0xLjg3LDEuNi0yLjM1LjcyLS4yMSwxLjgtLjM2LDMuNDctLjM2LDEuMzcsMCwyLjkuMDksNC4yOS43MSwxLjcyLjc2LDIuNzUsMi4xNiwyLjc1LDQuMiwwLDEuOS0uOSwzLjM3LTIuNTUsNC4yNWwzLjQ1LDQuMzRjLjgsMS4wMi4zLDIuMTYtMS44NSwyLjE2LTEuNjUsMC0yLjI3LS42Ni0zLjA1LTEuNzhsLTEuNzItMi40N2MtLjQ1LS42Ni0uOC0xLjMxLS44LTEuMzFoLTEuM3YzLjJaTTkxOC45NCw1MC41N3MuMzUuMDIuNy4wMmMxLjg1LDAsMi41Ny0uNjksMi41Ny0xLjcxLDAtMS4xOS0uOTctMS41Ny0yLjI3LTEuNTctLjU1LDAtMSwuMDctMSwuMDd2My4xOFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNOTM4LjIzLDUwLjY0YzEuMy44MywyLjQsMi4wMiwyLjQsMy45NiwwLDMuMDQtMi43Miw0Ljc5LTYuMDQsNC43OS0xLjE1LDAtMi4zLS4yMS0zLjQtLjY5LS44NS0uMzgtMS41Ny0uODgtMS41Ny0xLjgzcy42NS0yLjA5LDEuOC0yLjA5YzEuMDUsMCwxLjg1LDEsMy4yLDEsLjksMCwxLjQ3LS40MywxLjQ3LTEuMDIsMC0uNzQtLjg3LTEuMTktMS45NS0xLjczLTEuODUtLjkzLTQuMzctMi4wNC00LjM3LTQuODJzMi42Mi00LjcsNS44NC00LjdjMi4yNSwwLDQuNzQuOSw0Ljc0LDIuNDcsMCwuOS0uODIsMS45OS0xLjksMS45OS0uOTIsMC0xLjgyLS44My0yLjk1LS44My0uNzUsMC0xLjIuMzgtMS4yLjgzLDAsLjk3LDIuMTIsMS41LDMuOTIsMi42NiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik03NzIuMDksNzNjMS4zLjg4LDIuNCwyLjEzLDIuNCw0LjE4LDAsMy4yMS0yLjczLDUuMDYtNi4wNiw1LjA2LTEuMTUsMC0yLjMtLjIzLTMuNDEtLjczLS44NS0uNC0xLjU4LS45My0xLjU4LTEuOTNzLjY1LTIuMiwxLjgtMi4yYzEuMDUsMCwxLjg1LDEuMDUsMy4yMSwxLjA1LjksMCwxLjQ4LS40NSwxLjQ4LTEuMDgsMC0uNzgtLjg4LTEuMjUtMS45NS0xLjgzLTEuODUtLjk4LTQuMzgtMi4xNS00LjM4LTUuMDhzMi42My00Ljk2LDUuODYtNC45NmMyLjI1LDAsNC43Ni45NSw0Ljc2LDIuNiwwLC45NS0uODMsMi4xLTEuOSwyLjEtLjkzLDAtMS44My0uODgtMi45NS0uODgtLjc1LDAtMS4yLjQtMS4yLjg4LDAsMS4wMywyLjEzLDEuNTgsMy45MywyLjgiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNNzkyLjEzLDc5Ljc2YzAsLjgsMCwxLjM1LS4zNSwxLjgtLjM1LjQ1LS45My42OC0xLjkzLjY4cy0xLjU4LS4yMy0xLjkzLS42OGMtLjM1LS40NS0uMzUtMS0uMzUtMS44di00LjExaC01LjgxdjQuMTFjMCwuOCwwLDEuMzUtLjM1LDEuOC0uMzUuNDUtLjkzLjY4LTEuOTMuNjhzLTEuNTgtLjIzLTEuOTMtLjY4Yy0uMzUtLjQ1LS4zNS0xLS4zNS0xLjh2LTExLjUyYzAtLjgsMC0xLjM1LjM1LTEuOC4zNS0uNDUuOTMtLjY4LDEuOTMtLjY4czEuNTguMjMsMS45My42OGMuMzUuNDUuMzUsMSwuMzUsMS44djMuMzhoNS44MXYtMy4zOGMwLS44LDAtMS4zNS4zNS0xLjguMzUtLjQ1LjkzLS42OCwxLjkzLS42OHMxLjU4LjIzLDEuOTMuNjhjLjM1LjQ1LjM1LDEsLjM1LDEuOHYxMS41MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNODAzLjY0LDY1LjM2YzUuMzEsMCw4LjY0LDMuNTgsOC42NCw4LjQ0cy0zLjQzLDguNDQtOC43NCw4LjQ0LTguNjQtMy41OC04LjY0LTguNDQsMy40My04LjQ0LDguNzQtOC40NE04MDMuNTksNzguMzFjMi40OCwwLDQuMDgtMS42NSw0LjA4LTQuNTFzLTEuNi00LjUxLTQuMDgtNC41MS00LjA4LDEuNjUtNC4wOCw0LjUxLDEuNiw0LjUxLDQuMDgsNC41MSIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik04MjAuMzQsNzYuODFjLS40NSwwLS44My0uMDMtLjgzLS4wM3YyLjk4YzAsLjgsMCwxLjM1LS4zNSwxLjgtLjMzLjQ1LS45LjY4LTEuODguNjhzLTEuNTUtLjIzLTEuODgtLjY4Yy0uMzUtLjQ1LS4zNS0xLS4zNS0xLjh2LTExLjIyYzAtLjksMC0xLjg4LDEuNDMtMi40LjczLS4yOCwxLjktLjQzLDMuNDEtLjQzLDEuNjMsMCwzLjU2LjE4LDUuMTEsMS4xMywxLjQ1LjksMi4zMywyLjMsMi4zMyw0LjMzLDAsMy43Ni0zLjAxLDUuNjQtNi45OSw1LjY0TTgxOS41Miw3My4zM3MuMy4wNS43LjA1YzEuMzgsMCwyLjU1LS41NSwyLjU1LTEuOTgsMC0xLjMtMS0xLjktMi40NS0xLjktLjQzLDAtLjguMDUtLjguMDV2My43OFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNODQwLjY0LDc5LjY5YzAsLjgsMCwxLjM1LS4zNSwxLjgtLjMzLjQ1LS44OC42OC0xLjg1LjY4cy0xLjUzLS4yMy0xLjg1LS42OGMtLjM1LS40NS0uMzUtMS0uMzUtMS44di0xMi4yNWMwLTEuMDguNzgtMS43NSwyLjQ1LTEuNzVzMi4zOC42OCwzLjAxLDEuNWw1LjU2LDcuNjF2LTYuNjRjMC0uOCwwLTEuMzUuMzUtMS44LjMzLS40NS44OC0uNjgsMS44NS0uNjhzMS41My4yMywxLjg1LjY4Yy4zNS40NS4zNSwxLC4zNSwxLjh2MTIuMjdjMCwxLjItLjc4LDEuOC0yLjEzLDEuOHMtMi4wNS0uNTgtMi43LTEuNDNsLTYuMTktOC4wOXY2Ljk2WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik04NjMuNTMsNzguMTNjLjgsMCwxLjM1LDAsMS44LjMzLjQ1LjMuNjguODMuNjgsMS43M3MtLjIzLDEuNDMtLjY4LDEuNzNjLS40NS4zMy0xLC4zMy0xLjguMzNoLTUuOTRjLTEuNTUsMC0yLjEzLS41Ny0yLjEzLTIuMTN2LTExLjc0YzAtLjgsMC0xLjM1LjM1LTEuOC4zNS0uNDUuOTMtLjY4LDEuOTMtLjY4czEuNTguMjMsMS45My42OGMuMzUuNDUuMzUsMSwuMzUsMS44djkuNzdoMy41MVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNODI4LjIyLDc2Ljk1aDMuOThjLjMxLDAsLjU2LjI1LjU2LjU2djMuOThjMCwuMzEtLjI1LjU2LS41Ni41NmgtMy45OGMtLjMxLDAtLjU2LS4yNS0uNTYtLjU2di0zLjk4YzAtLjMxLjI1LS41Ni41Ni0uNTZaIiBmaWxsPSIjZmZmIi8+PC9nPjxnPjxnPjxwYXRoIGQ9Ik01Ny40Myw1NC40Nmw0LjQ3LTI1LjRjLjMxLTEuNzEsMS40LTIuNjMsMy4xMS0yLjYzaDExLjc4YzguOTMsMCwxNC4zNiw2Ljg4LDEyLjg4LDE1LjMzLTEuNDksOC41LTkuMzcsMTUuMzMtMTguMzEsMTUuMzNoLTExLjc4Yy0xLjcxLDAtMi40NS0uOTItMi4xNS0yLjYzWk03MS40OCw0OS4yMWM0LjczLDAsOC4xOS0yLjkzLDguOTgtNy40NC43OS00LjU1LTEuNjItNy40OS02LjM1LTcuNDVoLTMuOTRsLTIuNjMsMTQuODloMy45NFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTEwLjU0LDM1LjQxbC0uODgsNC44MmMtLjIyLDEuNC0xLjE0LDIuMDEtMi4yMywxLjkzLS4zNS0uMDQtLjY2LS4wNC0uOTYtLjA0LTMuNjgsMC01LjA0LDIuNTQtNS40Myw0Ljk1bC0xLjMxLDcuNGMtLjMxLDEuNzEtMS40LDIuNjMtMy4xMSwyLjYzaC0zLjc3Yy0xLjcxLDAtMi40NS0uOTItMi4xNS0yLjYzbDMuMTEtMTcuNzhjLjMxLTEuNzEsMS40LTIuNjMsMy4xMS0yLjYzaDMuNDJjMS43MSwwLDIuNDUuOTIsMi4xNSwyLjYzbC0uMzksMi4yM2MxLjU4LTQuNjksNS41Mi01LjM0LDYuNzQtNS4zNGguNTNjMS4yMywwLDEuMzEsMS4wMSwxLjE4LDEuODRaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTExMC43Niw0Ny41NGwxLjg4LTEwLjg2Yy4zMS0xLjcxLDEuNC0yLjYzLDMuMTEtMi42M2gzLjc3YzEuNzEsMCwyLjQ1LjkyLDIuMTUsMi42M2wtMS43NSw5Ljk4Yy0uMzEsMS44LS4yNiwzLjksMi4wNiwzLjlzMy4wMi0yLjEsMy4zMy0zLjlsMS43NS05Ljk4Yy4zMS0xLjcxLDEuNC0yLjYzLDMuMTEtMi42M2gzLjc3YzEuNzEsMCwyLjQ1LjkyLDIuMTUsMi42M2wtMy4xMSwxNy43OGMtLjMxLDEuNzEtMS40LDIuNjMtMy4xMSwyLjYzaC0zLjc3Yy0xLjcxLDAtMi40NS0uOTItMi4xNS0yLjYzbC4wNC0uMjJjLTEuNjYsMi4wNi0zLjksMy4zMy03LjAxLDMuMzMtNy4xNCwwLTYuODgtNi4yNi02LjIyLTEwLjAzWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xNDguNzYsNTEuNTdsLTEuMjMtNC42LTEuMzEsNy40OWMtLjMxLDEuNzEtMS40LDIuNjMtMy4xMSwyLjYzaC0zLjc3Yy0xLjcxLDAtMi40NS0uOTItMi4xNS0yLjYzbDQuNjQtMjYuNDFjLjMxLTEuNzEsMS40LTIuNjMsMy4xMS0yLjYzaDMuNzdjMS43MSwwLDIuNDUuOTIsMi4xNSwyLjYzbC0yLjY3LDE1LjIsNS44Mi03LjQ0Yy45Ni0xLjIzLDEuOTctMS43NSwzLjQyLTEuNzVoNC4xNmMyLjE5LDAsMi42MywxLjQsMS4wNSwzLjJsLTYuNyw3LjQ5LDEuNDksMy45Yy42NiwxLjUzLDEuNTgsMS43MSwyLjQ1LDEuNzEuMTgsMCwuNDgtLjA0Ljc0LS4wOSwxLjE0LS4yNiwxLjg0LS4wOSwyLjE1Ljg4bC43NCwyLjVjLjI2Ljk2LS4wOSwxLjg4LTEuMzEsMi41LTIuMDEsMS4wMS0zLjk0LDEuNDUtNS43OCwxLjQ1LTMuNzIsMC02LjQ0LTEuNDUtNy42Ni02WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xNjMuOTUsNjQuMjdsNC44Ni0yNy41OWMuMzEtMS43MSwxLjQtMi42MywzLjExLTIuNjNoMy43N2MxLjcxLDAsMi40NS45MiwyLjE1LDIuNjN2LjIyYzEuNTgtMi4wNiw0LjE2LTMuMzMsNy4xNC0zLjMzLDYuMTMsMCw5Ljk0LDUuMDQsOC43MSwxMnMtNi44MywxMi0xMi45NiwxMmMtMi45OCwwLTUuMTItMS4yNy01Ljk2LTMuMzdsLTEuOCwxMC4wN2MtLjMxLDEuNzEtMS4zNiwyLjYzLTMuMDcsMi42M2gtMy43N2MtMS43MSwwLTIuNS0uOTItMi4xOS0yLjYzWk0xODQuNjcsNDUuNTdjLjQ4LTIuODktLjc0LTUuMTItMy4zNy01LjEycy00LjY0LDIuMjMtNS4xMiw1LjEyYy0uNTMsMi44OS43LDUuMTIsMy4zMyw1LjEyczQuNjQtMi4yMyw1LjE3LTUuMTJaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTIxNS4xLDM1LjQxbC0uODgsNC44MmMtLjIyLDEuNC0xLjE0LDIuMDEtMi4yMywxLjkzLS4zNS0uMDQtLjY2LS4wNC0uOTYtLjA0LTMuNjgsMC01LjA0LDIuNTQtNS40Myw0Ljk1bC0xLjMxLDcuNGMtLjMxLDEuNzEtMS40LDIuNjMtMy4xMSwyLjYzaC0zLjc3Yy0xLjcxLDAtMi40NS0uOTItMi4xNS0yLjYzbDMuMTEtMTcuNzhjLjMxLTEuNzEsMS40LTIuNjMsMy4xMS0yLjYzaDMuNDJjMS43MSwwLDIuNDUuOTIsMi4xNSwyLjYzbC0uMzksMi4yM2MxLjU4LTQuNjksNS41Mi01LjM0LDYuNzQtNS4zNGguNTNjMS4yMywwLDEuMzEsMS4wMSwxLjE4LDEuODRaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTIxNC40OCw0NS41N2MxLjE0LTYuNjYsNy41My0xMiwxNS40Mi0xMnMxMi4zNSw1LjM0LDExLjIxLDEyYy0xLjE4LDYuNjYtNy41OCwxMi0xNS40NiwxMnMtMTIuMzUtNS4zNC0xMS4xNy0xMlpNMjMyLjc0LDQ1LjU3Yy40OC0yLjkzLTEuMjMtNC45OS00LjA3LTQuOTlzLTUuMzQsMi4xLTUuODIsNC45OWMtLjUzLDIuODksMS4xOCw0Ljk5LDQuMDcsNC45OXM1LjMtMi4wNiw1LjgyLTQuOTlaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTI0Mi45NCw0NS42NmMxLjE0LTYuMzEsNi43LTEyLjA5LDE1LjAyLTEyLjA5LDcuMjcsMCwxMS45MSw0LjM4LDEwLjY0LDExLjc0LS4yNiwxLjQ1LTEuNDksMi4wNi0zLjExLDIuMDZoLTE0LjQ1Yy0uMjIsMS4yNywxLjQ1LDMuNDYsNS4zNCwzLjQ2LDEuMDUsMCwyLjUtLjE3LDQuMi0uOTIsMS42Mi0uNywyLjgtLjYxLDMuNS43bC41Ny45MmMuNzQsMS4zMS40NCwyLjc2LTEuMTgsMy43Mi0yLjg5LDEuNjYtNi4xMywyLjMyLTkuMTEsMi4zMi04LjUsMC0xMi41Ny01LjMtMTEuNDMtMTEuOTFaTTI2MC44MSw0My4yMWMuMjYtMi4yMy0xLjY2LTMuMzMtMy45LTMuMzNzLTQuNiwxLjEtNS4xMiwzLjMzaDkuMDJaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTI3MS4zMiw1NC40NmwyLjQ1LTEzLjg4aC0xLjQ5Yy0uODMsMC0xLjIzLS40OC0xLjA5LTEuMzFsLjU3LTMuMzNjLjE4LS44My43NC0xLjMxLDEuNTgtMS4zMWgxLjQ5bC4yMi0xLjIzYzEuMTgtNi43NCw2LjctOC40NSwxMC44Mi04LjQ1LDMuNTksMCw4LjA2LDEuMzEsNy4xOCw2LjM5LS4wNC4xNy0uMDkuMzktLjE4LjYxLS4yMi44My0uNzQsMS4yMy0xLjUzLDEuMjNoLTQuMTJjLS42NiwwLS44OC0uNDQtLjc5LS44MywwLS4wOS4wNC0uMTMuMDQtLjIyLjA5LS41My0uMzUtMS4wNS0xLjE0LTEuMDVzLTEuNC40OC0xLjUzLDEuMjNsLS4zOSwyLjMyaDMuMTVjLjgzLDAsMS4yMy40OCwxLjA1LDEuMzFsLS41NywzLjMzYy0uMTMuODMtLjcsMS4zMS0xLjUzLDEuMzFoLTIuOTNsLTIuNDUsMTMuODhjLS4zMSwxLjcxLTEuNCwyLjYzLTMuMTEsMi42M2gtMy41NWMtMS43MSwwLTIuNDUtLjkyLTIuMTUtMi42M1oiIGZpbGw9IiNmZmYiLz48L2c+PHJlY3QgeD0iNTcuMyIgeT0iNzEuMjYiIHdpZHRoPSIyNC4xNSIgaGVpZ2h0PSIyNC4xNSIgZmlsbD0iI2JmYmZiZiIvPjxnPjxwYXRoIGQ9Ik05MS4zNyw4MC40OXYtNi45NmMwLS40Ny4yNS0uNzIuNzItLjcyaDEuMDhjLjQ3LDAsLjcyLjI1LjcyLjcydjUuNTJoMy4wNWMuNDcsMCwuNzIuMjUuNzIuNzJ2LjcyYzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTQuODVjLS40NywwLS43Mi0uMjUtLjcyLS43MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNOTguMzEsNzMuNDJjMC0uNjIuNDQtMS4xLDEuMzgtMS4xczEuMzguNDgsMS4zOCwxLjEtLjQ5LDEuMS0xLjM4LDEuMS0xLjM4LS40OC0xLjM4LTEuMVpNOTguNDYsODAuNDl2LTQuODdjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY0Ljg3YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTAxLjc3LDc4LjA2YzAtMS44MiwxLjU1LTMuMjksMy43MS0zLjI5LjcxLDAsMS40Ni4xNywyLjEuNTQuNC4yNS40MS42NC4xMSwxLjAxbC0uMy4zNmMtLjI4LjM1LS41OC4zNS0xLC4xNi0uMjktLjEyLS41NS0uMTYtLjc0LS4xNi0uODIsMC0xLjQuNTgtMS40LDEuMzhzLjU5LDEuMzgsMS40LDEuMzhjLjE5LDAsLjQ2LS4wNC43NC0uMTYuNDItLjE5LjczLS4yLDEuMDEuMTRsLjMuMzdjLjI5LjM2LjI4Ljc3LS4xNCwxLjAxLS42Mi4zNy0xLjM4LjU0LTIuMDcuNTQtMi4xNiwwLTMuNzEtMS40Ni0zLjcxLTMuMjlaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTEwOC44Niw4MC40OXYtNy4yM2MwLS40Ny4yNS0uNzIuNzItLjcyaDEuMDNjLjQ3LDAsLjcyLjI1LjcyLjcydjIuNDJjLjM1LS41Ni45LS45MSwxLjc1LS45MSwxLjk1LDAsMi4xOSwxLjcxLDIuMTksMi43NXYyLjk3YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MnYtMi43M2MwLS40OS0uMTEtMS4wNy0uNzQtMS4wN3MtLjczLjU4LS43MywxLjA3djIuNzNjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcyWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xMTYuODEsNzkuMDN2LTIuMzRoLS41Yy0uMjMsMC0uMzYtLjEzLS4zNi0uMzZ2LTEuMDdjMC0uMjMuMTMtLjM2LjM2LS4zNmguNzdsLjItMS4xMmMuMDUtLjI5LjI0LS40My41My0uNDNoLjk0Yy4zMSwwLC40OC4xNy40OC40OHYxLjA3aDEuMTRjLjIzLDAsLjM2LjEzLjM2LjM2djEuMDdjMCwuMjMtLjEzLjM2LS4zNi4zNmgtMS4xNHYyLjM2YzAsLjI4LjEzLjM4LjMuMzguMjUsMCwuMzQtLjI1LjM0LS40OCwwLS4wNywwLS4xMy0uMDEtLjE5LS4wMi0uMjUuMDYtLjM4LjMtLjM4aC44OWMuMTksMCwuMzUuMDcuNDEuMjYuMDYuMTYuMDguMzIuMS40OSwwLDEuNzYtMS4yNSwyLjIxLTIuMzMsMi4yMXMtMi40LS40Ny0yLjQtMi4zMVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTI1LjQ4LDgzLjU1Yy0uNDMtLjE4LS41Mi0uNTYtLjI5LS45N2wuMi0uMzdjLjIzLS40LjU1LS40OC45Ny0uMjkuNDEuMTcuODUuMywxLjMyLjMuOTQsMCwxLjYzLS40NiwxLjYzLTEuNjN2LS4xNmMtLjM0LjU2LTEuMDMuOTEtMS44NS45MS0xLjY4LDAtMi45My0xLjQ4LTIuOTMtMy4yOXMxLjI1LTMuMjksMi45My0zLjI5Yy44MiwwLDEuNDYuMzUsMS44Ljkydi0uMThjMC0uNDIuMjUtLjYxLjcyLS42MWguOTZjLjQ3LDAsLjcyLjI1LjcyLjcydjQuNzdjMCwyLjY5LTEuNjMsMy42My0zLjY4LDMuNjMtLjg2LDAtMS43Ni0uMTYtMi41MS0uNDhaTTEyOS4zMSw3OC4wNmMwLS43OS0uNDQtMS40NC0xLjE2LTEuNDRzLTEuMTkuNjUtMS4xOSwxLjQ0LjQ3LDEuNDQsMS4xOSwxLjQ0LDEuMTYtLjY1LDEuMTYtMS40NFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTM3LjM1LDc1LjI4djEuMzJjMCwuMzgtLjIyLjU1LS41Mi41My0uMTEtLjAxLS4xOS0uMDEtLjI4LS4wMS0xLjAxLDAtMS4yNS43LTEuMjUsMS4zNnYyLjAzYzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MnYtNC44N2MwLS40Ny4yNS0uNzIuNzItLjcyaC45NGMuNDcsMCwuNzIuMjUuNzIuNzJ2LjYxYy4yLTEuMjgsMS4yNS0xLjQ2LDEuNTgtMS40NmguMTRjLjM0LDAsLjQxLjI4LjQxLjVaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTEzNy45Myw3My40MmMwLS42Mi40NC0xLjEsMS4zOC0xLjFzMS4zOC40OCwxLjM4LDEuMS0uNDksMS4xLTEuMzgsMS4xLTEuMzgtLjQ4LTEuMzgtMS4xWk0xMzguMDcsODAuNDl2LTQuODdjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY0Ljg3YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTM5Ljc0LDgyLjI5czAtLjExLjAxLS4xN2MuMDItLjIzLjE2LS4zMy4zNy0uMzNoMS4xM2MuMTgsMCwuMjUuMTIuMjUuMjN2LjA2YzAsLjE0LjEuMjkuMzEuMjlzLjM0LS4xMy4zNC0uMzR2LTYuNGMuMDEtLjQ3LjI2LS43Mi43My0uNzJoLjk3Yy40NywwLC43Mi4yNS43Mi43MnY2LjFjMCwxLjg1LTEuNDMsMi4zMS0yLjU1LDIuMzEtLjk4LDAtMi4yOC0uMzYtMi4yOC0xLjc1Wk0xNDIuMDIsNzMuNDJjMC0uNjIuNDQtMS4xLDEuMzgtMS4xczEuMzguNDgsMS4zOCwxLjEtLjQ5LDEuMS0xLjM4LDEuMS0xLjM4LS40OC0xLjM4LTEuMVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTQ1LjU5LDgwLjAzYy0uMi0uNDQuMDUtLjc3LjUtLjg4bC40OC0uMTFjLjQxLS4xLjU2LjExLjg5LjQxLjE5LjE3LjQ0LjIzLjc0LjIzLjM2LDAsLjU5LS4xMS41OS0uMzEsMC0uMTItLjA1LS4yLS40Mi0uMzRsLS43Mi0uMjZjLS4zNS0uMTMtMS45Ny0uNTQtMS45Ny0xLjkyLDAtMS4yNiwxLjEyLTIuMDgsMi41Ny0yLjA4Ljg2LDAsMS41OC4yNSwyLjA5Ljg5LjMyLjQyLjExLjgyLS4zOC45NWwtLjQzLjEyYy0uMzguMTEtLjU4LS4wMS0uODUtLjIyLS4xMy0uMS0uMjktLjEzLS40NC0uMTMtLjI2LDAtLjQuMTQtLjQuM3MuMTMuMjMuNDIuMzJsLjcuMjljMS4zNy40OCwxLjk4LDEuMTUsMiwyLjAxLDAsMS40Mi0xLjI4LDIuMDQtMi43NSwyLjA0LTEuMjcsMC0yLjE5LS40Mi0yLjYxLTEuMzJaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTE1NS42MSw4MC42NGwtMS43My00LjkxYy0uMTgtLjQ5LjA2LS44My41OS0uODNoMS4yYy40MywwLC43LjE5Ljc5LjYybC41NSwyLjM1LjY0LTIuMjFjLjEyLS40Mi4zOC0uNjEuOC0uNjFoLjEyYy40MiwwLC42OC4xOS44LjYxbC42NCwyLjIxLjU1LTIuMzVjLjEtLjQzLjM2LS42Mi43OS0uNjJoMS4yYy41MywwLC43Ny4zNC41OS44M2wtMS43Myw0LjkxYy0uMTMuNC0uNC41OC0uODIuNThoLS42NGMtLjQyLDAtLjctLjE4LS44Mi0uNmwtLjY0LTIuMjEtLjY0LDIuMjFjLS4xMi40Mi0uNC42LS44Mi42aC0uNjRjLS40MiwwLS42OC0uMTgtLjgyLS41OFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTYzLjUsNzguMDZjMC0xLjgyLDEuNDktMy4yOSwzLjY1LTMuMjlzMy42NSwxLjQ2LDMuNjUsMy4yOS0xLjQ5LDMuMjktMy42NSwzLjI5LTMuNjUtMS40Ni0zLjY1LTMuMjlaTTE2OC41LDc4LjA2YzAtLjgtLjU4LTEuMzctMS4zNS0xLjM3cy0xLjM2LjU4LTEuMzYsMS4zNy41NiwxLjM3LDEuMzYsMS4zNywxLjM1LS41NiwxLjM1LTEuMzdaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTE3Ni4xNCw3NS4yOHYxLjMyYzAsLjM4LS4yMi41NS0uNTIuNTMtLjExLS4wMS0uMTktLjAxLS4yOC0uMDEtMS4wMSwwLTEuMjUuNy0xLjI1LDEuMzZ2Mi4wM2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LTQuODdjMC0uNDcuMjUtLjcyLjcyLS43MmguOTRjLjQ3LDAsLjcyLjI1LjcyLjcydi42MWMuMi0xLjI4LDEuMjUtMS40NiwxLjU4LTEuNDZoLjE0Yy4zNCwwLC40MS4yOC40MS41WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xNzYuNTEsNzguMDZjMC0xLjkxLDEuMjgtMy4yOSwyLjk2LTMuMjkuODIsMCwxLjQ2LjM1LDEuOC45MnYtMi40M2MwLS40Ny4yNS0uNzIuNzItLjcyaDEuMDNjLjQ3LDAsLjcyLjI1LjcyLjcydjcuMjNjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcydi0uMDZjLS4zNC41Ni0uOTguOTEtMS44LjkxLTEuNjgsMC0yLjk2LTEuMzgtMi45Ni0zLjI5Wk0xODEuMyw3OC4wNmMwLS43OS0uNDQtMS40LTEuMTYtMS40cy0xLjE2LjYxLTEuMTYsMS40LjQ0LDEuNCwxLjE2LDEuNCwxLjE2LS42MSwxLjE2LTEuNFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTg1LjQxLDc5LjAzdi0yLjM0aC0uNWMtLjIzLDAtLjM2LS4xMy0uMzYtLjM2di0xLjA3YzAtLjIzLjEzLS4zNi4zNi0uMzZoLjc3bC4yLTEuMTJjLjA1LS4yOS4yNC0uNDMuNTMtLjQzaC45NGMuMzEsMCwuNDguMTcuNDguNDh2MS4wN2gxLjE0Yy4yMywwLC4zNi4xMy4zNi4zNnYxLjA3YzAsLjIzLS4xMy4zNi0uMzYuMzZoLTEuMTR2Mi4zNmMwLC4yOC4xMy4zOC4zLjM4LjI1LDAsLjM0LS4yNS4zNC0uNDgsMC0uMDcsMC0uMTMtLjAxLS4xOS0uMDItLjI1LjA2LS4zOC4zLS4zOGguODljLjE5LDAsLjM1LjA3LjQxLjI2LjA2LjE2LjA4LjMyLjEuNDksMCwxLjc2LTEuMjUsMi4yMS0yLjMzLDIuMjFzLTIuNC0uNDctMi40LTIuMzFaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTE5My40Niw4MC40OXYtNC44N2MwLS40Ny4yNS0uNzIuNzItLjcyaDEuMDNjLjQ3LDAsLjcyLjI1LjcyLjcydi4wNmMuMzUtLjU2LjktLjkxLDEuNzUtLjkxLDEuOTUsMCwyLjE5LDEuNzEsMi4xOSwyLjc1djIuOTdjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcydi0yLjczYzAtLjQ5LS4xMS0xLjA3LS43NC0xLjA3cy0uNzMuNTgtLjczLDEuMDd2Mi43M2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTIwMC44NCw3My40MmMwLS42Mi40NC0xLjEsMS4zOC0xLjFzMS4zOC40OCwxLjM4LDEuMS0uNDksMS4xLTEuMzgsMS4xLTEuMzgtLjQ4LTEuMzgtMS4xWk0yMDAuOTksODAuNDl2LTQuODdjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY0Ljg3YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjA0LjMxLDc4LjA4YzAtMS43MywxLjI1LTMuMzEsMy41My0zLjMxLDEuOTksMCwzLjQ4LDEuMiwzLjQ4LDMuMjEsMCwuNC0uMy41Ni0uNzQuNTZoLTMuOTZjMCwuMzUuNTUuOTUsMS42Mi45NS4yOSwwLC42OC0uMDUsMS4xMi0uMjUuNDEtLjE5LjczLS4xNywxLC4xOWwuMTkuMjVjLjI4LjM2LjI1Ljc2LS4xNCwxLjAyLS43MS40Ni0xLjU2LjY0LTIuMzguNjQtMi4zMywwLTMuNzEtMS40NS0zLjcxLTMuMjZaTTIwOS4wOCw3Ny40MWMtLjA0LS42MS0uNjItLjkxLTEuMjQtLjkxcy0xLjIuMy0xLjI0LjkxaDIuNDdaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTIxMi41NCw3OS4wM3YtMi4zNGgtLjVjLS4yMywwLS4zNi0uMTMtLjM2LS4zNnYtMS4wN2MwLS4yMy4xMy0uMzYuMzYtLjM2aC43N2wuMi0xLjEyYy4wNS0uMjkuMjQtLjQzLjUzLS40M2guOTRjLjMxLDAsLjQ4LjE3LjQ4LjQ4djEuMDdoMS4xNGMuMjMsMCwuMzYuMTMuMzYuMzZ2MS4wN2MwLC4yMy0uMTMuMzYtLjM2LjM2aC0xLjE0djIuMzZjMCwuMjguMTMuMzguMy4zOC4yNSwwLC4zNC0uMjUuMzQtLjQ4LDAtLjA3LDAtLjEzLS4wMS0uMTktLjAyLS4yNS4wNi0uMzguMy0uMzhoLjg5Yy4xOSwwLC4zNS4wNy40MS4yNi4wNi4xNi4wOC4zMi4xLjQ5LDAsMS43Ni0xLjI1LDIuMjEtMi4zMywyLjIxcy0yLjQtLjQ3LTIuNC0yLjMxWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yMjEuMjIsODMuNTVjLS40My0uMTgtLjUyLS41Ni0uMjktLjk3bC4yLS4zN2MuMjMtLjQuNTUtLjQ4Ljk3LS4yOS40MS4xNy44NS4zLDEuMzIuMy45NCwwLDEuNjMtLjQ2LDEuNjMtMS42M3YtLjE2Yy0uMzQuNTYtMS4wMy45MS0xLjg1LjkxLTEuNjgsMC0yLjkzLTEuNDgtMi45My0zLjI5czEuMjUtMy4yOSwyLjkzLTMuMjljLjgyLDAsMS40Ni4zNSwxLjguOTJ2LS4xOGMwLS40Mi4yNS0uNjEuNzItLjYxaC45NmMuNDcsMCwuNzIuMjUuNzIuNzJ2NC43N2MwLDIuNjktMS42MywzLjYzLTMuNjgsMy42My0uODYsMC0xLjc2LS4xNi0yLjUxLS40OFpNMjI1LjA0LDc4LjA2YzAtLjc5LS40NC0xLjQ0LTEuMTYtMS40NHMtMS4xOS42NS0xLjE5LDEuNDQuNDcsMS40NCwxLjE5LDEuNDQsMS4xNi0uNjUsMS4xNi0xLjQ0WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yMjguMjUsNzguMDhjMC0xLjczLDEuMjUtMy4zMSwzLjUzLTMuMzEsMS45OSwwLDMuNDgsMS4yLDMuNDgsMy4yMSwwLC40LS4zLjU2LS43NC41NmgtMy45NmMwLC4zNS41NS45NSwxLjYyLjk1LjI5LDAsLjY4LS4wNSwxLjEyLS4yNS40MS0uMTkuNzMtLjE3LDEsLjE5bC4xOS4yNWMuMjguMzYuMjUuNzYtLjE0LDEuMDItLjcxLjQ2LTEuNTYuNjQtMi4zOC42NC0yLjMzLDAtMy43MS0xLjQ1LTMuNzEtMy4yNlpNMjMzLjAyLDc3LjQxYy0uMDQtLjYxLS42Mi0uOTEtMS4yNC0uOTFzLTEuMi4zLTEuMjQuOTFoMi40N1oiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjM1Ljc2LDc4LjA2YzAtMS45MSwxLjI4LTMuMjksMi45Ni0zLjI5LjgyLDAsMS40Ni4zNSwxLjguOTJ2LTIuNDNjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY3LjIzYzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MnYtLjA2Yy0uMzQuNTYtLjk4LjkxLTEuOC45MS0xLjY4LDAtMi45Ni0xLjM4LTIuOTYtMy4yOVpNMjQwLjU2LDc4LjA2YzAtLjc5LS40NC0xLjQtMS4xNi0xLjRzLTEuMTYuNjEtMS4xNiwxLjQuNDQsMS40LDEuMTYsMS40LDEuMTYtLjYxLDEuMTYtMS40WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNDguNjgsNzUuMjh2MS4zMmMwLC4zOC0uMjIuNTUtLjUyLjUzLS4xMS0uMDEtLjE5LS4wMS0uMjgtLjAxLTEuMDEsMC0xLjI1LjctMS4yNSwxLjM2djIuMDNjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcydi00Ljg3YzAtLjQ3LjI1LS43Mi43Mi0uNzJoLjk0Yy40NywwLC43Mi4yNS43Mi43MnYuNjFjLjItMS4yOCwxLjI1LTEuNDYsMS41OC0xLjQ2aC4xNGMuMzQsMCwuNDEuMjguNDEuNVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjQ5LjMzLDc4LjZ2LTIuOTdjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnYyLjczYzAsLjQ5LjExLDEuMDcuNzQsMS4wN3MuNzMtLjU4LjczLTEuMDd2LTIuNzNjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY0Ljg3YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MnYtLjA2Yy0uMzUuNTYtLjkuOTEtMS43NS45MS0xLjk2LDAtMi4xOS0xLjcxLTIuMTktMi43NVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjU5Ljk0LDc5LjdsLS41NS0xLjI2djIuMDVjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcydi03LjIzYzAtLjQ3LjI1LS43Mi43Mi0uNzJoMS4wM2MuNDcsMCwuNzIuMjUuNzIuNzJ2NC4xNmwxLjI0LTIuMDRjLjItLjM0LjQ2LS40OC44NS0uNDhoMS4xNGMuNiwwLC43OS4zOC40NC44OGwtMS40OCwyLjA1LjYsMS4wN2MuMjUuNDIuNTIuNDcuNzYuNDcuMDUsMCwuMTItLjAxLjE5LS4wMi4zLS4wNy41LS4wMi42NC4yNGwuMzIuNjhjLjEyLjI2LjA2LjUyLS4yNC42OC0uNS4yOC0xLjAxLjQtMS41MS40LTEuMDIsMC0xLjgzLS40LTIuNC0xLjY0WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNjUuMSw3OS4wM3YtMi4zNGgtLjVjLS4yMywwLS4zNi0uMTMtLjM2LS4zNnYtMS4wN2MwLS4yMy4xMy0uMzYuMzYtLjM2aC43N2wuMi0xLjEyYy4wNS0uMjkuMjQtLjQzLjUzLS40M2guOTRjLjMxLDAsLjQ4LjE3LjQ4LjQ4djEuMDdoMS4xNGMuMjMsMCwuMzYuMTMuMzYuMzZ2MS4wN2MwLC4yMy0uMTMuMzYtLjM2LjM2aC0xLjE0djIuMzZjMCwuMjguMTMuMzguMy4zOC4yNSwwLC4zNC0uMjUuMzQtLjQ4LDAtLjA3LDAtLjEzLS4wMS0uMTktLjAyLS4yNS4wNi0uMzguMy0uMzhoLjg5Yy4xOSwwLC4zNS4wNy40MS4yNi4wNi4xNi4wOC4zMi4xLjQ5LDAsMS43Ni0xLjI1LDIuMjEtMi4zMywyLjIxcy0yLjQtLjQ3LTIuNC0yLjMxWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNzAuMzksODMuMDdsLS4wNS0uMDdjLS4xNC0uMjMtLjEtLjQxLjEyLS41OC40NC0uMzMuOTQtLjkxLjk2LTEuNC0uMDYsMC0uMTIsMC0uMTctLjAxLS42LS4wOC0uOTUtLjY0LS45NS0xLjEsMC0uNjguNDYtMS4yOSwxLjMzLTEuMjksMS4wNiwwLDEuMzUuOTIsMS4zNSwxLjQyLDAsMS4zMS0xLDIuNjUtMi4wNCwzLjIxLS4yMy4xMi0uNDIuMDUtLjU2LS4xN1oiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNOTAuOTEsOTIuNDZjMC0xLjkxLDEuMjgtMy4yOSwyLjk2LTMuMjkuODIsMCwxLjQ2LjM1LDEuOC45MnYtMi40M2MwLS40Ny4yNS0uNzIuNzItLjcyaDEuMDNjLjQ3LDAsLjcyLjI1LjcyLjcydjcuMjNjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcydi0uMDZjLS4zNC41Ni0uOTguOTEtMS44LjkxLTEuNjgsMC0yLjk2LTEuMzgtMi45Ni0zLjI5Wk05NS43MSw5Mi40NmMwLS43OS0uNDQtMS40LTEuMTYtMS40cy0xLjE2LjYxLTEuMTYsMS40LjQ0LDEuNCwxLjE2LDEuNCwxLjE2LS42MSwxLjE2LTEuNFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNOTkuMTgsODcuODJjMC0uNjIuNDQtMS4xLDEuMzgtMS4xczEuMzguNDgsMS4zOCwxLjEtLjQ5LDEuMS0xLjM4LDEuMS0xLjM4LS40OC0xLjM4LTEuMVpNOTkuMzIsOTQuODl2LTQuODdjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY0Ljg3YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTAyLjY1LDkyLjQ4YzAtMS43MywxLjI1LTMuMzEsMy41My0zLjMxLDEuOTksMCwzLjQ4LDEuMiwzLjQ4LDMuMjEsMCwuNC0uMy41Ni0uNzQuNTZoLTMuOTZjMCwuMzUuNTUuOTUsMS42Mi45NS4yOSwwLC42OC0uMDUsMS4xMi0uMjUuNDEtLjE5LjczLS4xNywxLC4xOWwuMTkuMjVjLjI4LjM2LjI1Ljc2LS4xNCwxLjAyLS43MS40Ni0xLjU2LjY0LTIuMzguNjQtMi4zMywwLTMuNzEtMS40NS0zLjcxLTMuMjZaTTEwNy40Miw5MS44MWMtLjA0LS42MS0uNjItLjkxLTEuMjQtLjkxcy0xLjIuMy0xLjI0LjkxaDIuNDdaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTExMC40Nyw5NC44OXYtNC44N2MwLS40Ny4yNS0uNzIuNzItLjcyaDEuMDNjLjQ3LDAsLjcyLjI1LjcyLjcydi4wNmMuMzUtLjU2LjktLjkxLDEuNzUtLjkxLDEuOTUsMCwyLjE5LDEuNzEsMi4xOSwyLjc1djIuOTdjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcydi0yLjczYzAtLjQ5LS4xMS0xLjA3LS43NC0xLjA3cy0uNzMuNTgtLjczLDEuMDd2Mi43M2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTExOC40MSw5My40M3YtMi4zNGgtLjVjLS4yMywwLS4zNi0uMTMtLjM2LS4zNnYtMS4wN2MwLS4yMy4xMy0uMzYuMzYtLjM2aC43N2wuMi0xLjEyYy4wNS0uMjkuMjQtLjQzLjUzLS40M2guOTRjLjMxLDAsLjQ4LjE3LjQ4LjQ4djEuMDdoMS4xNGMuMjMsMCwuMzYuMTMuMzYuMzZ2MS4wN2MwLC4yMy0uMTMuMzYtLjM2LjM2aC0xLjE0djIuMzZjMCwuMjguMTMuMzguMy4zOC4yNSwwLC4zNC0uMjUuMzQtLjQ4LDAtLjA3LDAtLjEzLS4wMS0uMTktLjAyLS4yNS4wNi0uMzguMy0uMzhoLjg5Yy4xOSwwLC4zNS4wNy40MS4yNi4wNi4xNi4wOC4zMi4xLjQ5LDAsMS43Ni0xLjI1LDIuMjEtMi4zMywyLjIxcy0yLjQtLjQ3LTIuNC0yLjMxWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xMjYuMTUsOTIuNDZjMC0xLjkxLDEuMjgtMy4yOSwyLjk2LTMuMjkuODIsMCwxLjQ2LjM1LDEuOC45MnYtLjA3YzAtLjQ3LjI1LS43Mi43Mi0uNzJoMS4wM2MuNDcsMCwuNzIuMjUuNzIuNzJ2NC44N2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LS4wNmMtLjM0LjU2LS45OC45MS0xLjguOTEtMS42OCwwLTIuOTYtMS4zOC0yLjk2LTMuMjlaTTEzMC45NSw5Mi40NmMwLS43OS0uNDQtMS40LTEuMTYtMS40cy0xLjE2LjYxLTEuMTYsMS40LjQ0LDEuNCwxLjE2LDEuNCwxLjE2LS42MSwxLjE2LTEuNFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTM0LjU3LDk0Ljg5di03LjIzYzAtLjQ3LjI1LS43Mi43Mi0uNzJoMS4wM2MuNDcsMCwuNzIuMjUuNzIuNzJ2Ny4yM2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTEzOC4wMiw5NC40M2MtLjItLjQ0LjA1LS43Ny41LS44OGwuNDgtLjExYy40MS0uMS41Ni4xMS44OS40MS4xOS4xNy40NC4yMy43NC4yMy4zNiwwLC41OS0uMTEuNTktLjMxLDAtLjEyLS4wNS0uMi0uNDItLjM0bC0uNzItLjI2Yy0uMzUtLjEzLTEuOTctLjU0LTEuOTctMS45MiwwLTEuMjYsMS4xMi0yLjA4LDIuNTctMi4wOC44NiwwLDEuNTguMjUsMi4wOS44OS4zMi40Mi4xMS44Mi0uMzguOTVsLS40My4xMmMtLjM4LjExLS41OC0uMDEtLjg1LS4yMi0uMTMtLjEtLjI5LS4xMy0uNDQtLjEzLS4yNiwwLS40LjE0LS40LjNzLjEzLjIzLjQyLjMybC43LjI5YzEuMzcuNDgsMS45OCwxLjE1LDIsMi4wMSwwLDEuNDItMS4yOCwyLjA0LTIuNzUsMi4wNC0xLjI3LDAtMi4xOS0uNDItMi42MS0xLjMyWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xNDYuNTgsOTIuNDZjMC0xLjkxLDEuMjgtMy4yOSwyLjk2LTMuMjkuODIsMCwxLjQ2LjM1LDEuOC45MnYtLjA3YzAtLjQ3LjI1LS43Mi43Mi0uNzJoMS4wM2MuNDcsMCwuNzIuMjUuNzIuNzJ2NC44N2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LS4wNmMtLjM0LjU2LS45OC45MS0xLjguOTEtMS42OCwwLTIuOTYtMS4zOC0yLjk2LTMuMjlaTTE1MS4zOCw5Mi40NmMwLS43OS0uNDQtMS40LTEuMTYtMS40cy0xLjE2LjYxLTEuMTYsMS40LjQ0LDEuNCwxLjE2LDEuNCwxLjE2LS42MSwxLjE2LTEuNFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTU0LjY1LDkyLjQ2YzAtMS44MiwxLjU1LTMuMjksMy43MS0zLjI5LjcxLDAsMS40Ni4xNywyLjEuNTQuNC4yNS40MS42NC4xMSwxLjAxbC0uMy4zNmMtLjI4LjM1LS41OC4zNS0xLC4xNi0uMjktLjEyLS41NS0uMTYtLjc0LS4xNi0uODIsMC0xLjQuNTgtMS40LDEuMzhzLjU5LDEuMzgsMS40LDEuMzhjLjE5LDAsLjQ2LS4wNC43NC0uMTYuNDItLjE5LjczLS4yLDEuMDEuMTRsLjMuMzdjLjI5LjM2LjI4Ljc3LS4xNCwxLjAxLS42Mi4zNy0xLjM4LjU0LTIuMDcuNTQtMi4xNiwwLTMuNzEtMS40Ni0zLjcxLTMuMjlaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTE2MS43NSw5NC44OXYtNy4yM2MwLS40Ny4yNS0uNzIuNzItLjcyaDEuMDNjLjQ3LDAsLjcyLjI1LjcyLjcydjIuNDJjLjM1LS41Ni45LS45MSwxLjc1LS45MSwxLjk1LDAsMi4xOSwxLjcxLDIuMTksMi43NXYyLjk3YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MnYtMi43M2MwLS40OS0uMTEtMS4wNy0uNzQtMS4wN3MtLjczLjU4LS43MywxLjA3djIuNzNjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcyWiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xNjkuNjksOTMuNDN2LTIuMzRoLS41Yy0uMjMsMC0uMzYtLjEzLS4zNi0uMzZ2LTEuMDdjMC0uMjMuMTMtLjM2LjM2LS4zNmguNzdsLjItMS4xMmMuMDUtLjI5LjI0LS40My41My0uNDNoLjk0Yy4zMSwwLC40OC4xNy40OC40OHYxLjA3aDEuMTRjLjIzLDAsLjM2LjEzLjM2LjM2djEuMDdjMCwuMjMtLjEzLjM2LS4zNi4zNmgtMS4xNHYyLjM2YzAsLjI4LjEzLjM4LjMuMzguMjUsMCwuMzQtLjI1LjM0LS40OCwwLS4wNywwLS4xMy0uMDEtLjE5LS4wMi0uMjUuMDYtLjM4LjMtLjM4aC44OWMuMTksMCwuMzUuMDcuNDEuMjYuMDYuMTYuMDguMzIuMS40OSwwLDEuNzYtMS4yNSwyLjIxLTIuMzMsMi4yMXMtMi40LS40Ny0yLjQtMi4zMVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMTc0Ljc1LDkyLjQ4YzAtMS43MywxLjI1LTMuMzEsMy41My0zLjMxLDEuOTksMCwzLjQ4LDEuMiwzLjQ4LDMuMjEsMCwuNC0uMy41Ni0uNzQuNTZoLTMuOTZjMCwuMzUuNTUuOTUsMS42Mi45NS4yOSwwLC42OC0uMDUsMS4xMi0uMjUuNDEtLjE5LjczLS4xNywxLC4xOWwuMTkuMjVjLjI4LjM2LjI1Ljc2LS4xNCwxLjAyLS43MS40Ni0xLjU2LjY0LTIuMzguNjQtMi4zMywwLTMuNzEtMS40NS0zLjcxLTMuMjZaTTE3OS41Myw5MS44MWMtLjA0LS42MS0uNjItLjkxLTEuMjQtLjkxcy0xLjIuMy0xLjI0LjkxaDIuNDdaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTE4Ny4wOSw4OS42OHYxLjMyYzAsLjM4LS4yMi41NS0uNTIuNTMtLjExLS4wMS0uMTktLjAxLS4yOC0uMDEtMS4wMSwwLTEuMjUuNy0xLjI1LDEuMzZ2Mi4wM2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LTQuODdjMC0uNDcuMjUtLjcyLjcyLS43MmguOTRjLjQ3LDAsLjcyLjI1LjcyLjcydi42MWMuMi0xLjI4LDEuMjUtMS40NiwxLjU4LTEuNDZoLjE0Yy4zNCwwLC40MS4yOC40MS41WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0xODguMzksOTcuOTVjLS40My0uMTgtLjUyLS41Ni0uMjktLjk3bC4yLS4zN2MuMjMtLjQuNTUtLjQ4Ljk3LS4yOS40MS4xNy44NS4zLDEuMzIuMy45NCwwLDEuNjMtLjQ2LDEuNjMtMS42M3YtLjE2Yy0uMzQuNTYtMS4wMy45MS0xLjg1LjkxLTEuNjgsMC0yLjkzLTEuNDgtMi45My0zLjI5czEuMjUtMy4yOSwyLjkzLTMuMjljLjgyLDAsMS40Ni4zNSwxLjguOTJ2LS4xOGMwLS40Mi4yNS0uNjEuNzItLjYxaC45NmMuNDcsMCwuNzIuMjUuNzIuNzJ2NC43N2MwLDIuNjktMS42MywzLjYzLTMuNjgsMy42My0uODYsMC0xLjc2LS4xNi0yLjUxLS40OFpNMTkyLjIxLDkyLjQ2YzAtLjc5LS40NC0xLjQ0LTEuMTYtMS40NHMtMS4xOS42NS0xLjE5LDEuNDQuNDcsMS40NCwxLjE5LDEuNDQsMS4xNi0uNjUsMS4xNi0xLjQ0WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yMDAuMjUsODkuNjh2MS4zMmMwLC4zOC0uMjIuNTUtLjUyLjUzLS4xMS0uMDEtLjE5LS4wMS0uMjgtLjAxLTEuMDEsMC0xLjI1LjctMS4yNSwxLjM2djIuMDNjMCwuNDctLjI1LjcyLS43Mi43MmgtMS4wM2MtLjQ3LDAtLjcyLS4yNS0uNzItLjcydi00Ljg3YzAtLjQ3LjI1LS43Mi43Mi0uNzJoLjk0Yy40NywwLC43Mi4yNS43Mi43MnYuNjFjLjItMS4yOCwxLjI1LTEuNDYsMS41OC0xLjQ2aC4xNGMuMzQsMCwuNDEuMjguNDEuNVoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjAwLjU4LDkyLjQ2YzAtMS44MiwxLjQ5LTMuMjksMy42NS0zLjI5czMuNjUsMS40NiwzLjY1LDMuMjktMS40OSwzLjI5LTMuNjUsMy4yOS0zLjY1LTEuNDYtMy42NS0zLjI5Wk0yMDUuNTgsOTIuNDZjMC0uOC0uNTgtMS4zNy0xLjM1LTEuMzdzLTEuMzYuNTgtMS4zNiwxLjM3LjU2LDEuMzcsMS4zNiwxLjM3LDEuMzUtLjU2LDEuMzUtMS4zN1oiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjA4LjcxLDk0Ljg5di00Ljg3YzAtLjQ3LjI1LS43Mi43Mi0uNzJoMS4wM2MuNDcsMCwuNzIuMjUuNzIuNzJ2LjA2Yy4zNS0uNTYuOS0uOTEsMS43NS0uOTEsMS45NSwwLDIuMTksMS43MSwyLjE5LDIuNzV2Mi45N2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LTIuNzNjMC0uNDktLjExLTEuMDctLjc0LTEuMDdzLS43My41OC0uNzMsMS4wN3YyLjczYzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjE1LjkzLDkyLjQ2YzAtMS45MSwxLjI4LTMuMjksMi45Ni0zLjI5LjgyLDAsMS40Ni4zNSwxLjguOTJ2LTIuNDNjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY3LjIzYzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MnYtLjA2Yy0uMzQuNTYtLjk4LjkxLTEuOC45MS0xLjY4LDAtMi45Ni0xLjM4LTIuOTYtMy4yOVpNMjIwLjcyLDkyLjQ2YzAtLjc5LS40NC0xLjQtMS4xNi0xLjRzLTEuMTYuNjEtMS4xNiwxLjQuNDQsMS40LDEuMTYsMS40LDEuMTYtLjYxLDEuMTYtMS40WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yMjguNiw5NS4wN2wtMi4yMi00LjkzYy0uMjMtLjQ5LDAtLjg0LjU0LS44NGgxLjE0Yy40MiwwLC43LjE4LjgzLjU5bDEuMDQsMy4wNiwxLjA3LTMuMDZjLjEzLS40LjQtLjU5LjgyLS41OWgxLjE1Yy41NCwwLC43OC4zNS41NS44NGwtMi4yMSw0LjkzYy0uMTcuMzctLjQzLjU0LS44NC41NGgtMS4wM2MtLjQxLDAtLjY3LS4xNy0uODQtLjU0WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yMzMuODMsOTIuNDZjMC0xLjkxLDEuMjgtMy4yOSwyLjk2LTMuMjkuODIsMCwxLjQ2LjM1LDEuOC45MnYtLjA3YzAtLjQ3LjI1LS43Mi43Mi0uNzJoMS4wM2MuNDcsMCwuNzIuMjUuNzIuNzJ2NC44N2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LS4wNmMtLjM0LjU2LS45OC45MS0xLjguOTEtMS42OCwwLTIuOTYtMS4zOC0yLjk2LTMuMjlaTTIzOC42Myw5Mi40NmMwLS43OS0uNDQtMS40LTEuMTYtMS40cy0xLjE2LjYxLTEuMTYsMS40LjQ0LDEuNCwxLjE2LDEuNCwxLjE2LS42MSwxLjE2LTEuNFoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjQyLjI0LDk0Ljg5di00Ljg3YzAtLjQ3LjI1LS43Mi43Mi0uNzJoMS4wM2MuNDcsMCwuNzIuMjUuNzIuNzJ2LjA2Yy4zNS0uNTYuOS0uOTEsMS43NS0uOTEsMS45NSwwLDIuMTksMS43MSwyLjE5LDIuNzV2Mi45N2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LTIuNzNjMC0uNDktLjExLTEuMDctLjc0LTEuMDdzLS43My41OC0uNzMsMS4wN3YyLjczYzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MloiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjUyLjEyLDkyLjQ2YzAtMS45MSwxLjI4LTMuMjksMi45Ni0zLjI5LjgyLDAsMS40Ni4zNSwxLjguOTJ2LTIuNDNjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnY3LjIzYzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MnYtLjA2Yy0uMzQuNTYtLjk4LjkxLTEuOC45MS0xLjY4LDAtMi45Ni0xLjM4LTIuOTYtMy4yOVpNMjU2LjkxLDkyLjQ2YzAtLjc5LS40NC0xLjQtMS4xNi0xLjRzLTEuMTYuNjEtMS4xNiwxLjQuNDQsMS40LDEuMTYsMS40LDEuMTYtLjYxLDEuMTYtMS40WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNjAuMiw5Mi40OGMwLTEuNzMsMS4yNS0zLjMxLDMuNTMtMy4zMSwxLjk5LDAsMy40OCwxLjIsMy40OCwzLjIxLDAsLjQtLjMuNTYtLjc0LjU2aC0zLjk2YzAsLjM1LjU1Ljk1LDEuNjIuOTUuMjksMCwuNjgtLjA1LDEuMTItLjI1LjQxLS4xOS43My0uMTcsMSwuMTlsLjE5LjI1Yy4yOC4zNi4yNS43Ni0uMTQsMS4wMi0uNzEuNDYtMS41Ni42NC0yLjM4LjY0LTIuMzMsMC0zLjcxLTEuNDUtMy43MS0zLjI2Wk0yNjQuOTgsOTEuODFjLS4wNC0uNjEtLjYyLS45MS0xLjI0LS45MXMtMS4yLjMtMS4yNC45MWgyLjQ3WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yNzAuNjksOTcuNTh2LTcuNTZjMC0uNDcuMjUtLjcyLjcyLS43MmgxLjAzYy40NywwLC43Mi4yNS43Mi43MnYuMDZjLjM0LS41Ni45OC0uOTEsMS44LS45MSwxLjY4LDAsMi45NiwxLjM4LDIuOTYsMy4yOXMtMS4yOCwzLjI5LTIuOTYsMy4yOWMtLjgyLDAtMS40Ni0uMzUtMS44LS45MnYyLjc2YzAsLjQ3LS4yNS43Mi0uNzIuNzJoLTEuMDNjLS40NywwLS43Mi0uMjUtLjcyLS43MlpNMjc1LjQ1LDkyLjQ2YzAtLjc5LS40NC0xLjQtMS4xNi0xLjRzLTEuMTYuNjEtMS4xNiwxLjQuNDQsMS40LDEuMTYsMS40LDEuMTYtLjYxLDEuMTYtMS40WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yODMuMyw4OS42OHYxLjMyYzAsLjM4LS4yMi41NS0uNTIuNTMtLjExLS4wMS0uMTktLjAxLS4yOC0uMDEtMS4wMSwwLTEuMjUuNy0xLjI1LDEuMzZ2Mi4wM2MwLC40Ny0uMjUuNzItLjcyLjcyaC0xLjAzYy0uNDcsMC0uNzItLjI1LS43Mi0uNzJ2LTQuODdjMC0uNDcuMjUtLjcyLjcyLS43MmguOTRjLjQ3LDAsLjcyLjI1LjcyLjcydi42MWMuMi0xLjI4LDEuMjUtMS40NiwxLjU4LTEuNDZoLjE0Yy4zNCwwLC40MS4yOC40MS41WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yODMuNjMsOTIuNDZjMC0xLjgyLDEuNDktMy4yOSwzLjY1LTMuMjlzMy42NSwxLjQ2LDMuNjUsMy4yOS0xLjQ5LDMuMjktMy42NSwzLjI5LTMuNjUtMS40Ni0zLjY1LTMuMjlaTTI4OC42Myw5Mi40NmMwLS44LS41OC0xLjM3LTEuMzUtMS4zN3MtMS4zNi41OC0xLjM2LDEuMzcuNTYsMS4zNywxLjM2LDEuMzcsMS4zNS0uNTYsMS4zNS0xLjM3WiIgZmlsbD0iI2ZmZiIvPjxwYXRoIGQ9Ik0yOTEuNDQsOTIuNDhjMC0xLjczLDEuMjUtMy4zMSwzLjUzLTMuMzEsMS45OSwwLDMuNDgsMS4yLDMuNDgsMy4yMSwwLC40LS4zLjU2LS43NC41NmgtMy45NmMwLC4zNS41NS45NSwxLjYyLjk1LjI5LDAsLjY4LS4wNSwxLjEyLS4yNS40MS0uMTkuNzMtLjE3LDEsLjE5bC4xOS4yNWMuMjguMzYuMjUuNzYtLjE0LDEuMDItLjcxLjQ2LTEuNTYuNjQtMi4zOC42NC0yLjMzLDAtMy43MS0xLjQ1LTMuNzEtMy4yNlpNMjk2LjIxLDkxLjgxYy0uMDQtLjYxLS42Mi0uOTEtMS4yNC0uOTFzLTEuMi4zLTEuMjQuOTFoMi40N1oiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMjk5LjY0LDk0Ljg5di0zLjhoLS40MWMtLjIzLDAtLjM2LS4xMy0uMzYtLjM2di0uOTFjMC0uMjMuMTMtLjM2LjM2LS4zNmguNDF2LS4zNGMwLTEuODUsMS40My0yLjMxLDIuNTUtMi4zMS45OCwwLDIuMjguMzYsMi4yOCwxLjc1LDAsLjA1LDAsLjExLS4wMS4xNy0uMDIuMjMtLjE2LjMzLS4zNy4zM2gtMS4xM2MtLjE4LDAtLjI1LS4xMi0uMjUtLjIzdi0uMDZjMC0uMTQtLjE0LS4yOS0uMzYtLjI5cy0uMzYuMTMtLjM2LjM0di42NGguODZjLjIzLDAsLjM2LjEzLjM2LjM2di45MWMwLC4yMy0uMTMuMzYtLjM2LjM2aC0uOHYzLjhjMCwuNDctLjI1LjcyLS43Mi43MmgtLjk3Yy0uNDcsMC0uNzItLjI1LS43Mi0uNzJaIiBmaWxsPSIjZmZmIi8+PHBhdGggZD0iTTMwMy41NCw5NC41NmMwLS43MS41OC0xLjIyLDEuMzgtMS4yMnMxLjM5LjUyLDEuMzksMS4yMi0uNjEsMS4xOS0xLjM5LDEuMTktMS4zOC0uNS0xLjM4LTEuMTlaIiBmaWxsPSIjZmZmIi8+PC9nPjwvZz48L3N2Zz4=';

const ROLL_WIDTH_MM = 550;      // 55 cm wide
const DEFAULT_LENGTH_MM = 1000;  // Default 1 meter
const MIN_LENGTH_MM = 1000;      // Minimum 1 meter
const MAX_LENGTH_MM = 50000;     // Maximum 50 meters

const DPI_TARGET = 300;
const MM_PER_INCH = 25.4;
let displayPxPerMm = 1.6;
let idCounter = 0;

// Stores cloned ArrayBuffers of uploaded AI/PDF files keyed by logo _originalId.
// Used by the PDF export to embed the original PDF page via pdf-lib's embedPdf,
// preserving 100% of vector content including gradients, patterns, and text.
const pdfSourceBuffers = new Map();

// Shared SVG source strings keyed by _originalId.
// Instead of storing _svgSource on every Fabric object (400 copies = 400 identical strings),
// we store one copy here and look it up when needed (export, recolor).
// Saves ~100s of MB with many logo copies.
const svgSourceStore = new Map();
/** Lookup SVG source: object-level override first, then shared store. */
/* Originele (onbewerkte) SVG-bron per logo — voor de Reset-knop in de
   logo-editor. Wordt één keer gezet bij het laden en daarna NOOIT gemuteerd
   (svgSourceStore verandert wél mee met verkleuringen). */
const pristineSvgStore = new Map();

function getSvgSource(obj) {
  return obj._svgSource || (obj._originalId && svgSourceStore.get(obj._originalId)) || null;
}

const state = {
  sheetFormat: 'dtf55',  // active format key
  sheet: { id: 'dtf-roll', w: ROLL_WIDTH_MM, h: DEFAULT_LENGTH_MM },
  rollLengthM: 1.0,  // Length in meters (user-facing, DTF only)
  unit: 'cm',
  lang: 'nl',
  selectedId: null,
  gapMm: 10,
  sheetBg: 'checker',
  zoom: 1,
  fillTemplate: null,
  manualMode: false,  // true = free placement, no collision/snap/rotation restrictions
};

/* =========================================================
   UNDO/REDO SYSTEM
   ========================================================= */
const undoRedoStack = {
  undo: [],
  redo: [],
  _statsDirty: true,
  _statsCache: null,
  // 15 stappen. Beelddata van rasterlogo's zit NIET meer in elke stap maar
  // één keer in _imgSrcPool (v2.66.4), dus een stap is klein.
  maxStates: 15,

  push(state) {
    this.undo.push(state);
    if(this.undo.length > this.maxStates) this.undo.shift();
    this.redo = [];
    this._statsDirty = true;
  },

  pop() {
    return this.undo.pop();
  },

  peekRedo() {
    return this.redo.length > 0 ? this.redo[this.redo.length - 1] : null;
  },

  pushRedo(state) {
    this.redo.push(state);
    if(this.redo.length > this.maxStates) this.redo.shift();
    this._statsDirty = true;
  },

  popRedo() {
    return this.redo.pop();
  }
};

/* ── Undo / redo helpers (v2.66.4) ──
   Commit-model: _committedState is de laatst vastgelegde toestand van het vel.
   pushUndo()  — "leg vast": als het vel veranderd is t.o.v. _committedState,
                 gaat _committedState op de undo-stapel en wordt de huidige
                 toestand de nieuwe _committedState. Mag dus zowel VÓÓR als NÁ
                 een wijziging aangeroepen worden: vóór sluit openstaande
                 wijzigingen af als eigen stap, ná legt de wijziging zelf vast.
                 Zonder verschil doet hij niets. Eén klik op undo is genoeg.
   Interactieve transforms (slepen/schalen/draaien) worden vastgelegd via
   before:transform en object:modified op het canvas. */

let _isLoadingState = false;       // guard: don't record while restoring
let _committedState = null;        // { json, svgSnap } — laatst vastgelegde toestand
/* Draaihoek waarmee een logo "op zijn zij" wordt gelegd bij indelen/kopiëren.
   Een logo dat van zichzelf staand (portret) is, moet met 270° liggen om
   rechtop te lezen; 90° zet het op de kop (v2.62.2). Zodra de gebruiker zelf
   een logo naar 90° of 270° draait, onthouden we die keuze per logo. */
const _rotPref = new Map();
function _rotAngleFor(oid, mmW, mmH){
  const pref = oid != null ? _rotPref.get(oid) : null;
  if(pref === 90 || pref === 270) return pref;
  return (mmH > mmW) ? 270 : 90;
}
function _packRotAngle(o){ return _rotAngleFor(o._originalId, o._mmW, o._mmH); }

function _snapshotSvgSources() {
  // Capture current svgSource per _originalId for undo restore.
  // Only stores entries that exist — typically a few KB instead of hundreds of MB.
  const snap = {};
  svgSourceStore.forEach((val, key) => { snap[key] = val; });
  // Also capture any per-object overrides (recolored copies)
  canvas.getObjects().forEach(o => {
    if(o._svgSource && o._originalId) snap[o._originalId] = o._svgSource;
  });
  return snap;
}

function _restoreSvgSources(snap) {
  if(!snap) return;
  Object.entries(snap).forEach(([key, val]) => svgSourceStore.set(key, val));
  // Re-attach to objects that need it
  canvas.getObjects().forEach(o => {
    if(o._originalId && snap[o._originalId]) o._svgSource = snap[o._originalId];
  });
}

/* Undo-snapshot zonder dubbele beelddata: elke kopie van een rasterlogo deelt
   dezelfde base64-src. We bewaren die src één keer in een pool en zetten in de
   snapshot alleen een korte verwijzing ("@img:N"). Zonder dit was een undo-stap
   bij 100 kopieën van een PNG van 3,6 MB al 358 MB en crashte de browser rond
   150-200 kopieën ("Invalid string length"). v2.66.4 */
const _imgSrcPool = new Map();      // N -> src
const _imgRefByEl = new WeakMap();  // HTMLImageElement -> N
const _imgRefBySrc = new Map();     // src -> N (na undo/redo zijn het nieuwe elementen met dezelfde src)
let _imgSrcSeq = 0;
function _imgRefFor(o){
  const el = o._originalElement || o._element;
  if(!el) return null;
  let ref = _imgRefByEl.get(el);
  if(ref == null){
    const src = o.getSrc();
    if(!src || src.length < 4096) return null;
    ref = _imgRefBySrc.get(src);
    if(ref == null){
      ref = ++_imgSrcSeq;
      _imgSrcPool.set(ref, src);
      _imgRefBySrc.set(src, ref);
    }
    _imgRefByEl.set(el, ref);
  }
  return '@img:' + ref;
}
function _clearImgSrcPool(){
  _imgSrcPool.clear();
  _imgRefBySrc.clear();
}
function _serializeForUndo(){
  const objects = canvas.getObjects().filter(o => !o.excludeFromExport).map(o => {
    if(o.type === 'image'){
      const ref = _imgRefFor(o);
      if(ref){ o.getSrc = () => ref; try { return canvas._toObject(o, 'toObject', FABRIC_UNDO_PROPS); } finally { delete o.getSrc; } }
    }
    return canvas._toObject(o, 'toObject', FABRIC_UNDO_PROPS);
  });
  // Zelfde vorm als canvas.toJSON(): versie, objecten, achtergrond/overlay
  return JSON.stringify(Object.assign({ version: fabric.version, objects },
    canvas.__serializeBgOverlay('toObject', FABRIC_UNDO_PROPS)));
}
function _rehydrateUndoJson(jsonStr){
  if(jsonStr.indexOf('"@img:') === -1) return jsonStr;
  const data = JSON.parse(jsonStr);
  (data.objects||[]).forEach(o => {
    if(typeof o.src === 'string' && o.src.startsWith('@img:')) o.src = _imgSrcPool.get(+o.src.slice(5)) || '';
  });
  return data;
}

function _currentUndoState(){
  return { json: _serializeForUndo(), svgSnap: _snapshotSvgSources() };
}

function pushUndo() {
  if(_isLoadingState) return;
  const cur = _currentUndoState();
  if(_committedState && cur.json === _committedState.json) return; // niets veranderd
  if(_committedState){
    undoRedoStack.undo.push(_committedState);
    if(undoRedoStack.undo.length > undoRedoStack.maxStates) undoRedoStack.undo.shift();
    undoRedoStack.redo = [];        // new action kills redo branch
  }
  _committedState = cur;
  undoRedoStack._statsDirty = true;
  updateUndoRedoButtons();
}

function undo() {
  if(_isLoadingState) return;
  pushUndo();                       // openstaande wijzigingen eerst vastleggen
  if(undoRedoStack.undo.length === 0) return;
  const prev = undoRedoStack.undo.pop();
  undoRedoStack.redo.push(_committedState);
  _committedState = prev;
  loadCanvasState(prev.json, prev.svgSnap);
  updateUndoRedoButtons();
}

function redo() {
  if(_isLoadingState) return;
  pushUndo();                       // nieuwe wijzigingen wissen de redo-tak
  if(undoRedoStack.redo.length === 0) return;
  const next = undoRedoStack.redo.pop();
  undoRedoStack.undo.push(_committedState);
  _committedState = next;
  loadCanvasState(next.json, next.svgSnap);
  updateUndoRedoButtons();
}

function loadCanvasState(jsonStr, svgSnap) {
  _isLoadingState = true;
  invalidateAllThumbs();
  canvas.loadFromJSON(_rehydrateUndoJson(jsonStr), () => {
    // Re-attach SVG sources from snapshot
    if(svgSnap) _restoreSvgSources(svgSnap);
    canvas.getObjects().forEach(o => attachObjListeners(o));
    canvas.renderAll();
    _isLoadingState = false;
    // Basislijn opnieuw uit het geladen vel halen, zodat kleine verschillen na
    // het laden niet als nieuwe wijziging tellen (en de redo-tak niet wissen)
    _committedState = _currentUndoState();
    renderItemList();
    renderSelectedPanel();
    updateInfoBar();
    undoRedoStack._statsDirty = true;
  });
}

function updateUndoRedoButtons() {
  const undoBtn = document.getElementById('undoBtn');
  const redoBtn = document.getElementById('redoBtn');
  if(undoBtn) undoBtn.disabled = undoRedoStack.undo.length === 0;
  if(redoBtn) redoBtn.disabled = undoRedoStack.redo.length === 0;
}

const { jsPDF } = window.jspdf;

/* =========================================================
   CANVAS
   ========================================================= */
const canvas = new fabric.Canvas('canvas', {
  backgroundColor: null,
  preserveObjectStacking: true,
  selection: true,
});
// Fabric schaalt met Shift ingedrukt juist NIET proportioneel. Zo raakten
// logo's ongemerkt uit verhouding (v2.66.8). Slepen is altijd proportioneel;
// een afwijkende verhouding kan alleen nog bewust via de maatvelden met het
// slotje open.
canvas.uniScaleKey = null;

// Props serialized with canvas.toJSON — used by undo, clone, and export.
// NOTE: _svgSource is EXCLUDED from undo serialization (FABRIC_UNDO_PROPS) to save
// ~100s of MB. It's stored in svgSourceStore keyed by _originalId and re-attached
// after undo/redo restore. Full list (FABRIC_EXTRA_PROPS) is used for export/clone.
const FABRIC_EXTRA_PROPS = [
  '_id','_originalId','_name','_naturalW','_naturalH',
  '_mmW','_mmH','_mmLeft','_mmTop','_isFillTile','_svgSource',
  '_embeddedRasterW','_embeddedRasterH','_vectorOrigin','_recolored','_hasGradients',
  '_pdfPageW','_pdfPageH','_rasterEdited','_hasAppliedOutline','_textParams','_pdfCropBox','_pdfHasLayers','_cmykColorMap','_hiFiVector',
  '_userGroup',  // v2.64.0: groep op het vel (blijft bewaard in undo en .gsb-opdrachten)
  '_freeRatio'   // v2.66.8: verhouding bewust losgelaten via de maatvelden (slotje open)
];
const FABRIC_UNDO_PROPS = FABRIC_EXTRA_PROPS.filter(p => p !== '_svgSource');

/* Interactieve transforms: vóór het slepen openstaande wijzigingen vastleggen
   (meestal een no-op), na afloop de transform zelf. Via een microtask, zodat
   eerst de per-object 'modified'-handler en de multi-selectie-handler
   (clamp/overlap/mm-sync) klaar zijn. */
canvas.on('before:transform', () => { pushUndo(); });
canvas.on('object:modified', () => { Promise.resolve().then(pushUndo); });

// Startpunt van de undo-historie: het lege vel
_committedState = _currentUndoState();

/* ── Adaptieve object-caching ──────────────────────────────────────
   Vectorgroepen staan standaard op objectCaching=false voor maximale
   scherpte. Met veel logo's op het vel (grote gang sheets, "vel vullen")
   moet Fabric dan ELKE frame alle paths opnieuw tekenen → traag.
   Boven de drempel schakelen we caching in (bitmap per object), eronder
   weer uit. Debounced zodat bulk-uploads maar één pass kosten. */
const CACHE_GROUP_THRESHOLD = 40;
let _cacheStratTimer = null;
function _updateCachingStrategy(){
  const groups = canvas.getObjects().filter(o => o._mmW && o.type === 'group');
  const useCache = groups.length > CACHE_GROUP_THRESHOLD;
  let changed = false;
  groups.forEach(o => {
    if(o.objectCaching !== useCache){
      o.objectCaching = useCache;
      o.dirty = true;
      changed = true;
    }
  });
  if(changed) canvas.requestRenderAll();
}
function _updateCachingStrategySoon(){
  clearTimeout(_cacheStratTimer);
  _cacheStratTimer = setTimeout(_updateCachingStrategy, 250);
}
canvas.on('object:removed', _updateCachingStrategySoon);

function attachObjListeners(o){
  _updateCachingStrategySoon();
  o.on('modified', ()=>{
    if(!state.manualMode){ clampObjToSheet(o); preventOverlap(o); }
    syncMmFromPx(o);
    // Undo-stap wordt vastgelegd door canvas.on('object:modified')
  });
  o.on('moving', ()=>{
    if(!state.manualMode){ clampObjToSheet(o); preventOverlap(o); }
    syncMmFromPx(o);
    drawAlignmentGuides(o);
  });
  o.on('scaling',  ()=>{ if(!state.manualMode) clampObjToSheet(o); syncMmFromPx(o); });
  o.on('rotating', ()=>{
    if(!state.manualMode){
      // Snap to 0°, 90° of 270° (180° valt terug op 0°). 270° moet kunnen: voor
      // een staand logo is dat de leesbare liggende stand (v2.62.2).
      const raw = ((o.angle % 360) + 360) % 360;
      const snapped = raw < 45 || raw >= 315 ? 0 : (raw < 135 ? 90 : (raw < 225 ? 0 : 270));
      if(snapped === 90 || snapped === 270) _rotPref.set(o._originalId, snapped);
      if(Math.abs(o.angle - snapped) > 0.1) o.rotate(snapped);
      clampObjToSheet(o);
    }
    syncMmFromPx(o);
  });
  o.set({
    cornerColor:'#1d9aaf', cornerStrokeColor:'#1d9aaf', borderColor:'#1d9aaf',
    cornerSize:10, transparentCorners:false, hasRotatingPoint:true,
    lockUniScaling: true, // always lock aspect ratio
  });
  // Hide side/edge scaling handles — only corners allowed (proportional)
  o.setControlsVisibility({ mt:false, mb:false, ml:false, mr:false });
}

/* =========================================================
   SMART ALIGNMENT GUIDES
   ========================================================= */
const guideCtx = document.createElement('canvas').getContext('2d');
let guideLines = { h: [], v: [] };

function drawAlignmentGuides(movingObj) {
  if(!movingObj) return;
  guideLines = { h: [], v: [] };

  const snapThreshold = 3 * displayPxPerMm; // 3mm in pixels
  const movingRect = movingObj.getBoundingRect(true, true);

  canvas.getObjects().forEach(o => {
    if(o === movingObj || !o._mmW) return;
    const otherRect = o.getBoundingRect(true, true);

    // Check horizontal alignment (left, center, right edges)
    if(Math.abs(movingRect.left - otherRect.left) < snapThreshold)
      guideLines.v.push(movingRect.left);
    if(Math.abs((movingRect.left + movingRect.width/2) - (otherRect.left + otherRect.width/2)) < snapThreshold)
      guideLines.v.push(movingRect.left + movingRect.width/2);
    if(Math.abs((movingRect.left + movingRect.width) - (otherRect.left + otherRect.width)) < snapThreshold)
      guideLines.v.push(movingRect.left + movingRect.width);

    // Check vertical alignment (top, center, bottom edges)
    if(Math.abs(movingRect.top - otherRect.top) < snapThreshold)
      guideLines.h.push(movingRect.top);
    if(Math.abs((movingRect.top + movingRect.height/2) - (otherRect.top + otherRect.height/2)) < snapThreshold)
      guideLines.h.push(movingRect.top + movingRect.height/2);
    if(Math.abs((movingRect.top + movingRect.height) - (otherRect.top + otherRect.height)) < snapThreshold)
      guideLines.h.push(movingRect.top + movingRect.height);
  });

  canvas.requestRenderAll();
}

canvas.on('after:render', () => {
  if(!guideLines.h.length && !guideLines.v.length) return;

  const ctx = canvas.contextContainer;
  ctx.save();
  ctx.strokeStyle = '#1d9aaf';
  ctx.lineWidth = 1;
  ctx.setLineDash([3, 3]);

  // Draw vertical guides
  guideLines.v.forEach(x => {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  });

  // Draw horizontal guides
  guideLines.h.forEach(y => {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  });

  ctx.restore();
});

canvas.on('mouse:up', () => {
  guideLines = { h: [], v: [] };
});

// Keep an object's axis-aligned bounding rect inside the sheet (the canvas).
// Works for rotated, scaled, and centered-origin objects.
function clampObjToSheet(obj){
  if(!obj || !obj.setCoords) return;
  obj.setCoords();
  const br = obj.getBoundingRect(true, true);
  const cw = canvas.getWidth(), ch = canvas.getHeight();
  let dx = 0, dy = 0;
  if(br.width <= cw){
    if(br.left < 0) dx = -br.left;
    else if(br.left + br.width > cw) dx = cw - (br.left + br.width);
  } else {
    // Logo wider than sheet: snap left edge to 0.
    dx = -br.left;
  }
  if(br.height <= ch){
    if(br.top < 0) dy = -br.top;
    else if(br.top + br.height > ch) dy = ch - (br.top + br.height);
  } else {
    dy = -br.top;
  }
  if(dx || dy){
    obj.left += dx;
    obj.top  += dy;
    obj.setCoords();
  }
}

/* Prevent overlap: push a moving object away from others, respecting gap.
   Uses axis-aligned bounding rects for speed. Finds the smallest push
   direction (left, right, up, down) to resolve each collision. */
function preventOverlap(moving){
  if(state.manualMode) return;
  if(!moving || !moving.setCoords) return;
  const gapPx = (state.gapMm || 0) * displayPxPerMm;
  const objs = canvas.getObjects();

  // Multiple passes to resolve cascade overlaps (max 5)
  for(let pass = 0; pass < 5; pass++){
    let anyPushed = false;
    moving.setCoords();
    const mr = moving.getBoundingRect(true, true);

    for(const other of objs){
      if(other === moving || !other._mmW) continue;
      if(moving.type === 'activeSelection' && moving._objects?.includes(other)) continue;
      other.setCoords();
      const or = other.getBoundingRect(true, true);

      const overlapX = (mr.left < or.left + or.width + gapPx) && (mr.left + mr.width + gapPx > or.left);
      const overlapY = (mr.top < or.top + or.height + gapPx) && (mr.top + mr.height + gapPx > or.top);

      if(overlapX && overlapY){
        const pushRight = (or.left + or.width + gapPx) - mr.left;
        const pushLeft  = mr.left + mr.width + gapPx - or.left;
        const pushDown  = (or.top + or.height + gapPx) - mr.top;
        const pushUp    = mr.top + mr.height + gapPx - or.top;

        const min = Math.min(pushRight, pushLeft, pushDown, pushUp);
        if(min === pushRight)     moving.left += pushRight;
        else if(min === pushLeft) moving.left -= pushLeft;
        else if(min === pushDown) moving.top  += pushDown;
        else                      moving.top  -= pushUp;

        moving.setCoords();
        clampObjToSheet(moving);
        anyPushed = true;
        // Re-get mr for next iteration within this pass
        break; // restart inner loop with updated position
      }
    }
    if(!anyPushed) break;
  }
}

function resizeSheet(){
  const wrap = document.getElementById('canvasWrap');
  const isDTF = SHEET_FORMATS[state.sheetFormat]?.isDTF;
  // DTF: fit to width only (canvas scrolls vertically)
  // Fixed sheets (A3/A4/A5): fit both width and height
  const rulerSpace = isDTF ? 100 : 20;
  const maxW = wrap.clientWidth - rulerSpace;
  const maxH = wrap.clientHeight - 40;
  const sheetMmW = state.sheet.w, sheetMmH = state.sheet.h;
  const basePxW = sheetMmW * 3;
  const basePxH = sheetMmH * 3;
  let fitScale;
  if(isDTF){
    fitScale = Math.min(maxW/basePxW, 1);
  } else {
    fitScale = Math.min(maxW/basePxW, maxH/basePxH, 1);
  }
  let scale = fitScale * state.zoom;
  // Browser-limiet: een canvas mag max ~32k px per dimensie zijn (en grote
  // canvassen kosten pxW×pxH×4 bytes). Bij lange DTF-rollen (tot 50 m) cappen
  // we de canvashoogte, anders rendert de browser NIETS meer.
  const MAX_CANVAS_PX = 16000;
  if(basePxH * scale > MAX_CANVAS_PX){
    scale = MAX_CANVAS_PX / basePxH;
  }
  const pxW = Math.round(sheetMmW * 3 * scale);
  const pxH = Math.round(sheetMmH * 3 * scale);
  displayPxPerMm = pxW / sheetMmW;
  window._displayPxPerMm = displayPxPerMm;

/* ── Kleur-popover: alle <input type=color> krijgen een eigen kiezer met
     palet, hex-veld en expliciete "Kies kleur"-knop (native picker sluit
     onduidelijk door wegklikken) ── */
const GSB_PALETTE = ['#FFFFFF','#000000','#dc2626','#FF6600','#F39200','#FFE100','#16a34a','#00B7C6','#1d9aaf','#2563eb','#1e3a8a','#65358c','#d946ef','#ec4899','#8B4513','#6b7280'];
let _cpTarget = null, _cpEl = null;
function _closeColorPop(){ if(_cpEl && _cpEl.parentNode) _cpEl.parentNode.removeChild(_cpEl); _cpEl = null; _cpTarget = null; }
function _openColorPop(input){
  _closeColorPop();
  _cpTarget = input;
  const cur = input.value || '#000000';
  const el = document.createElement('div');
  el.style.cssText = 'position:fixed;z-index:9500;background:#fff;border:1px solid #e5e7eb;border-radius:12px;box-shadow:0 10px 32px rgba(0,0,0,.22);padding:12px;width:216px;font-family:Inter,sans-serif';
  el.innerHTML = '<div style="display:grid;grid-template-columns:repeat(8,1fr);gap:5px;margin-bottom:10px">'
    + GSB_PALETTE.map(c => '<button data-c="'+c+'" style="width:20px;height:20px;border-radius:5px;border:1px solid rgba(0,0,0,.15);background:'+c+';cursor:pointer;padding:0"></button>').join('')
    + '</div>'
    + '<div style="display:flex;gap:6px;align-items:center;margin-bottom:10px">'
    + '<div id="cpPrev" style="width:26px;height:26px;border-radius:6px;border:1px solid #ddd;background:'+cur+';flex-shrink:0"></div>'
    + '<input id="cpHex" type="text" value="'+cur.toUpperCase()+'" style="flex:1;min-width:0;padding:5px 7px;border:1px solid #e5e7eb;border-radius:6px;font-size:.78rem;font-family:monospace">'
    + '<button id="cpMore" title="Vrij kiezen (kleurenwiel)" style="padding:5px 7px;border:1px solid #e5e7eb;border-radius:6px;background:#fff;cursor:pointer;font-size:.72rem">&#127912;</button>'
    + '</div>'
    + '<div style="display:flex;gap:4px;align-items:center;margin:-2px 0 8px">'
    + '<span style="font-size:.66rem;color:#6b7280;width:34px">CMYK</span>'
    + ['c','m','y','k'].map(k => '<input data-cmyk="'+k+'" type="number" min="0" max="100" style="width:100%;min-width:0;padding:4px;border:1px solid #e5e7eb;border-radius:5px;font-size:.72rem">').join('')
    + '</div>'
    + '<div id="cpCmyk" style="display:none"></div>'
    + '<button id="cpApply" style="width:100%;padding:8px 0;border:none;border-radius:8px;background:linear-gradient(135deg,#1d9aaf,#65358c);color:#fff;font-weight:700;font-size:.8rem;cursor:pointer">Kies kleur</button>';
  document.body.appendChild(el);
  const r = input.getBoundingClientRect();
  let x = Math.min(r.left, innerWidth - 232), y = r.bottom + 8;
  if(y + 200 > innerHeight) y = r.top - 208;
  el.style.left = Math.max(8, x) + 'px'; el.style.top = Math.max(8, y) + 'px';
  const hexIn = el.querySelector('#cpHex'), prev = el.querySelector('#cpPrev');
  const cmykEl = el.querySelector('#cpCmyk');
  const norm = v => { v = (v||'').trim(); if(!v.startsWith('#')) v = '#'+v; return /^#[0-9a-fA-F]{6}$/.test(v) ? v : null; };
  const cmykIns = [...el.querySelectorAll('[data-cmyk]')];
  const showCmyk = hex => {
    try{
      const n = parseInt(hex.slice(1), 16);
      const c = rgbToCmyk((n>>16)&255, (n>>8)&255, n&255);
      const v = { c:c.c, m:c.m, y:c.y, k:c.k };
      cmykIns.forEach(inp => inp.value = v[inp.dataset.cmyk]);
    }catch(_){ }
  };
  const cmykToHex = () => {
    const g = k => Math.max(0, Math.min(100, parseFloat((cmykIns.find(i=>i.dataset.cmyk===k)||{}).value) || 0)) / 100;
    const c=g('c'), m=g('m'), y=g('y'), k=g('k');
    const h = x => Math.round(255*(1-x)*(1-k)).toString(16).padStart(2,'0');
    return ('#'+h(c)+h(m)+h(y)).toUpperCase();
  };
  cmykIns.forEach(inp => inp.oninput = () => { const v = cmykToHex(); hexIn.value = v; prev.style.background = v; });
  showCmyk(cur);
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = e => { e.stopPropagation(); hexIn.value = b.dataset.c.toUpperCase(); prev.style.background = b.dataset.c; showCmyk(b.dataset.c); });
  hexIn.oninput = () => { const v = norm(hexIn.value); if(v){ prev.style.background = v; showCmyk(v); } };
  el.querySelector('#cpMore').onclick = e => {
    e.stopPropagation();
    input._gsbNative = true;
    input.addEventListener('input', function _sync(){ hexIn.value = input.value.toUpperCase(); prev.style.background = input.value; if(!_cpEl) input.removeEventListener('input', _sync); });
    try{ input.showPicker(); }catch(_){ input.click(); }
  };
  el.querySelector('#cpApply').onclick = e => {
    e.stopPropagation();
    const v = norm(hexIn.value);
    if(!v){ hexIn.style.borderColor = '#dc2626'; return; }
    input.value = v;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    _closeColorPop();
  };
  el.addEventListener('click', e => e.stopPropagation());
  _cpEl = el;
}
document.addEventListener('click', (e) => {
  const t = e.target;
  if(t && t.tagName === 'INPUT' && t.type === 'color'){
    if(t._gsbNative){ t._gsbNative = false; return; } // "vrij kiezen" → native door
    e.preventDefault();
    _openColorPop(t);
  } else if(_cpEl && !_cpEl.contains(t)){
    _closeColorPop();
  }
}, true);

/* ── Thema (licht = standaard, donker per account) ── */
function gsbApplyTheme(theme){
  const th = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', th);
  try{ localStorage.setItem('gsb-theme', th); }catch(_){ }
}
window.gsbApplyTheme = gsbApplyTheme;
function gsbToggleTheme(){
  const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = cur === 'dark' ? 'light' : 'dark';
  gsbApplyTheme(next);
  _syncThemeIcon();
  // In het account vastzetten (indien ingelogd)
  try{ if(window.gsAuth && gsAuth.user && gsAuth.updateProfile) gsAuth.updateProfile({ theme: next }); }catch(_){ }
}
window.gsbToggleTheme = gsbToggleTheme;
function _syncThemeIcon(){
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const m = document.getElementById('themeIconMoon'), s = document.getElementById('themeIconSun');
  if(m) m.style.display = dark ? 'none' : '';
  if(s) s.style.display = dark ? '' : 'none';
}
setTimeout(_syncThemeIcon, 0);
try{
  if(window.gsAuth && typeof gsAuth.onReady === 'function'){
    gsAuth.onReady(() => { if(gsAuth.profile && gsAuth.profile.theme) gsbApplyTheme(gsAuth.profile.theme); });
  }
}catch(_){ }
  canvas.setWidth(pxW);
  canvas.setHeight(pxH);
  const shadow = document.getElementById('sheetShadow');
  shadow.style.width = pxW+'px';
  shadow.style.height = pxH+'px';
  canvas.getObjects().forEach(o=>{
    if(o._mmW && o._mmH){
      // _mmW/_mmH are ALWAYS LOGICAL (unrotated) dimensions.
      // Scales always map logical dims to fabric dims — NO swap for rotation.
      // Fabric's rotation transform handles the visual swap automatically.
      o.scaleX = (o._mmW * displayPxPerMm) / o.width;
      o.scaleY = (o._mmH * displayPxPerMm) / o.height;
      o.setCoords();
      // Position via bounding-rect offset — works for any origin and any angle.
      const br = o.getBoundingRect(true, true);
      const targetLeft = o._mmLeft * displayPxPerMm;
      const targetTop  = o._mmTop  * displayPxPerMm;
      o.left += targetLeft - br.left;
      o.top  += targetTop  - br.top;
      o.setCoords();
    }
  });
  canvas.requestRenderAll();
  updateInfoBar();
  // Toon de EFFECTIEVE zoom (kan lager zijn dan state.zoom door de canvas-cap)
  const effZoom = fitScale > 0 ? (scale / fitScale) : state.zoom;
  document.getElementById('zoomVal').textContent = Math.round(effZoom * 100) + '%';
  renderRuler();
  renderHRuler();
}

/* =========================================================
   VERTICAL RULER (left of canvas)
   ========================================================= */
function renderRuler(){
  const ruler = document.getElementById('canvasRuler');
  if(!ruler) return;
  const pxH = canvas.getHeight();
  const pxPerMm = displayPxPerMm;
  ruler.style.height = pxH + 'px';
  ruler.innerHTML = '';

  const totalMm = state.sheet.h;
  // Adaptieve tick-dichtheid: bij lange rollen (tot 50 m) geen 5000 DOM-nodes
  // per zoom/resize bouwen. Max ~600 ticks; labels schalen mee.
  let cmStep = 10;                       // 1cm ticks (standaard)
  if(totalMm > 30000) cmStep = 100;      // >30m: alleen 10cm ticks
  else if(totalMm > 12000) cmStep = 50;  // >12m: 5cm ticks
  else if(totalMm > 6000) cmStep = 20;   // >6m: 2cm ticks
  const labelStep = cmStep <= 10 ? 100 : (cmStep <= 50 ? 500 : 1000); // mm tussen labels

  const frag = document.createDocumentFragment();
  for(let mm = 0; mm <= totalMm; mm += cmStep){
    const y = mm * pxPerMm;
    const cm = mm / 10;
    const isMeter = mm % 1000 === 0;
    const isLabel = mm % labelStep === 0;
    const isHalf = mm % (labelStep / 2) === 0;

    const tick = document.createElement('div');
    tick.className = 'ruler-tick';
    tick.style.top = y + 'px';

    if(isMeter){
      tick.classList.add('ruler-meter');
      tick.style.width = '100%';
      if(mm > 0){
        const label = document.createElement('span');
        label.className = 'ruler-label ruler-label-meter';
        label.textContent = (mm/1000) + 'm';
        tick.appendChild(label);
      }
    } else if(isLabel){
      tick.style.width = '60%';
      const label = document.createElement('span');
      label.className = 'ruler-label';
      label.textContent = cm;
      tick.appendChild(label);
    } else if(isHalf){
      tick.style.width = '45%';
    } else {
      tick.style.width = '25%';
    }
    frag.appendChild(tick);
  }
  ruler.appendChild(frag);
}

/* =========================================================
   HORIZONTAL RULER (above canvas)
   ========================================================= */
function renderHRuler(){
  const hruler = document.getElementById('canvasHRuler');
  if(!hruler) return;
  const pxW = canvas.getWidth();
  const pxPerMm = displayPxPerMm;
  hruler.style.width = pxW + 'px';
  hruler.innerHTML = '';

  const totalMm = state.sheet.w; // 550mm = 55cm
  const cmStep = 10; // 1cm = 10mm

  for(let mm = 0; mm <= totalMm; mm += cmStep){
    const x = mm * pxPerMm;
    const cm = mm / 10;
    const is10cm = mm % 100 === 0;
    const is5cm = mm % 50 === 0;

    const tick = document.createElement('div');
    tick.className = 'hruler-tick';
    tick.style.left = x + 'px';

    if(is10cm){
      tick.style.height = '100%';
      if(mm > 0 && mm < totalMm){
        const label = document.createElement('span');
        label.className = 'hruler-label';
        label.textContent = cm;
        tick.appendChild(label);
      }
    } else if(is5cm){
      tick.style.height = '55%';
    } else {
      tick.style.height = '30%';
    }
    hruler.appendChild(tick);
  }
}

/* =========================================================
   ROLL LENGTH INPUT
   ========================================================= */
// Returns the lowest Y (mm) that would clear all placed logos + gap.
function getContentBottomMm(){
  let maxY = 0;
  canvas.getObjects().forEach(o=>{
    if(o._mmTop != null && o._mmH != null){
      maxY = Math.max(maxY, o._mmTop + visMmH(o));
    }
  });
  return maxY;
}

function updateRollLength(lengthM){
  lengthM = Math.round(Math.max(MIN_LENGTH_MM/1000, Math.min(MAX_LENGTH_MM/1000, parseFloat(lengthM) || DEFAULT_LENGTH_MM/1000)));

  // Block shrinking below content extent
  const contentMm = getContentBottomMm();
  const contentM = Math.ceil(contentMm / 1000); // round up to nearest whole meter
  if(lengthM < contentM){
    toast(t('rollTooShort'), 'warn', 4000);
    const inp = document.getElementById('rollLengthInput');
    if(inp) inp.value = state.rollLengthM;
    return;
  }

  state.rollLengthM = lengthM;
  state.sheet.h = lengthM * 1000;
  resizeSheet();
  const inp = document.getElementById('rollLengthInput');
  if(inp) inp.value = state.rollLengthM;
  updateInfoBar();
  updateSummary();
}

// Auto-extend the canvas when logos are placed beyond the current length.
// Called after every logo placement / move / duplicate / fill.
function autoExtendIfNeeded(){
  if(!SHEET_FORMATS[state.sheetFormat]?.isDTF) return; // fixed sheets don't auto-extend
  const contentMm = getContentBottomMm();
  const marginMm = state.gapMm || 5;
  const neededMm = contentMm + marginMm;
  if(neededMm > state.sheet.h && neededMm <= MAX_LENGTH_MM){
    // Extend in 1m increments (round up to nearest 1000mm)
    const newH = Math.min(MAX_LENGTH_MM, Math.ceil(neededMm / 1000) * 1000);
    state.sheet.h = newH;
    state.rollLengthM = newH / 1000;
    resizeSheet();
    const inp = document.getElementById('rollLengthInput');
    if(inp) inp.value = state.rollLengthM;
    updateInfoBar();
    updateSummary();
  }
}

function switchSheetFormat(key){
  const fmt = SHEET_FORMATS[key];
  if(!fmt) return;
  // Warn if logos won't fit on the new format
  const contentBottom = getContentBottomMm();
  const contentRight = getContentRightMm();
  if(canvas.getObjects().some(o => o._mmW)){
    if(contentRight > fmt.w || (!fmt.isDTF && contentBottom > fmt.h)){
      toast(t('formatTooSmall'), 'warn', 4000);
      return;
    }
  }
  state.sheetFormat = key;
  state.sheet.w = fmt.w;
  if(fmt.isDTF){
    // Preserve current roll length or reset to 1m
    const neededH = Math.max(DEFAULT_LENGTH_MM, Math.ceil(contentBottom / 1000) * 1000);
    state.sheet.h = neededH;
    state.rollLengthM = neededH / 1000;
  } else {
    state.sheet.h = fmt.h;
    state.rollLengthM = fmt.h / 1000;
  }
  renderSheetFormatPicker();
  resizeSheet();
  toggleRulerVisibility();
  repackAll();
}

function getContentRightMm(){
  let maxX = 0;
  canvas.getObjects().forEach(o=>{
    if(o._mmLeft != null && o._mmW != null){
      maxX = Math.max(maxX, o._mmLeft + visMmW(o));
    }
  });
  return maxX;
}

function toggleRulerVisibility(){
  // Rulers are always visible for all formats
}

function renderSheetFormatPicker(){
  const container = document.getElementById('sizeGrid');
  container.innerHTML = '';

  // Format buttons 2×2 grid with dimensions
  Object.keys(SHEET_FORMATS).forEach(key=>{
    const fmt = SHEET_FORMATS[key];
    // Role-gated formats: only show to users with matching role
    if(fmt.roles){
      const userRole = window.gsAuth?.profile?.role || 'user';
      if(!fmt.roles.includes(userRole)) return;
    }
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'format-btn' + (state.sheetFormat === key ? ' active' : '');
    const dimW = state.unit === 'cm' ? `${(fmt.w/10).toFixed(1)}` : `${fmt.w}`;
    const dimH = state.unit === 'cm' ? `${(fmt.h/10).toFixed(1)}` : `${fmt.h}`;
    const unit = state.unit === 'cm' ? 'cm' : 'mm';
    const sizeText = fmt.isDTF ? `${dimW} ${unit} ${t('width').toLowerCase()}` : `${dimW} × ${dimH} ${unit}`;
    btn.innerHTML = `<span class="fmt-title">${fmt.label}</span><span class="fmt-size">${sizeText}</span>`;
    btn.onclick = ()=> switchSheetFormat(key);
    container.appendChild(btn);
  });

  // DTF-specific: length stepper BELOW all format buttons (full width)
  const isDTF = SHEET_FORMATS[state.sheetFormat]?.isDTF;
  // Remove old length stepper if present
  const oldLength = container.parentElement.querySelector('.dtf-length-stepper');
  if(oldLength) oldLength.remove();

  if(isDTF){
    const lengthDiv = document.createElement('div');
    lengthDiv.className = 'dtf-length-stepper';
    lengthDiv.style.cssText = 'margin-top:10px';
    lengthDiv.innerHTML = `
      <label style="font-size:.8rem;color:var(--muted);font-weight:500;display:block;margin-bottom:6px">${t('rollLength')}</label>
      <div class="gap-stepper-wrap">
        <button type="button" class="gap-step-btn" id="lengthDec">−</button>
        <input type="number" id="rollLengthInput" min="${MIN_LENGTH_MM/1000}" max="${MAX_LENGTH_MM/1000}" step="1" value="${state.rollLengthM}" readonly>
        <span class="gap-unit">${t('lengthUnit')}</span>
        <button type="button" class="gap-step-btn" id="lengthInc">+</button>
      </div>
    `;
    // Insert after the sizeGrid container (not inside it)
    container.parentElement.insertBefore(lengthDiv, container.nextSibling);

    lengthDiv.querySelector('#lengthDec').onclick = ()=> updateRollLength(state.rollLengthM - 1);
    lengthDiv.querySelector('#lengthInc').onclick = ()=> updateRollLength(state.rollLengthM + 1);
    lengthDiv.querySelector('#rollLengthInput').onchange = e=> updateRollLength(Math.round(parseFloat(e.target.value) || 1));
  }
}

function fmtSize(mmW, mmH){
  if(state.unit==='mm') return `${mmW} × ${mmH} mm`;
  return `${(mmW/10).toFixed(1)} × ${(mmH/10).toFixed(1)} cm`;
}

function fmtRollSize(){
  const w = state.sheet.w;
  const h = state.sheet.h;
  if(state.unit==='mm') return `${w} × ${h} mm`;
  return `${(w/10).toFixed(1)} × ${(h/10).toFixed(1)} cm`;
}

function updateInfoBar(){
  document.getElementById('infoSize').textContent = fmtRollSize();
  const totalArea = state.sheet.w * state.sheet.h;
  let used = 0;
  let logoCount = 0;
  const uniqueIds = new Set();
  canvas.getObjects().forEach(o=>{ if(o._mmW){ used += o._mmW * o._mmH; logoCount++; uniqueIds.add(o._originalId); } });
  const pct = Math.min(100, Math.round((used/totalArea)*100));
  document.getElementById('infoUsedVal').textContent = pct+'%';
  document.getElementById('infoLogoCount').textContent = logoCount;
  document.getElementById('fillMeter').style.width = pct+'%';
  // Optimize button only active with 2+ unique logos on the sheet
  const optBtn = document.getElementById('optimizeBtn');
  if(optBtn) optBtn.disabled = uniqueIds.size < 2;
  // Clear button only active with 1+ logo on the sheet
  document.getElementById('clearBtn').disabled = logoCount < 1;
  // Update fill button (may enable when single unique logo exists)
  if(typeof updateFillBtn === 'function') updateFillBtn();
  updateSummary();
}

document.getElementById('unitToggle').addEventListener('click', e=>{
  if(e.target.tagName!=='BUTTON') return;
  const u = e.target.dataset.unit;
  state.unit = u;
  [...e.currentTarget.children].forEach(b=>b.classList.toggle('active', b.dataset.unit===u));
  renderSheetFormatPicker();
  updateInfoBar();
  renderSelectedPanel();
  renderItemList();
  syncGapUI();
});

/* =========================================================
   UPLOAD
   ========================================================= */
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
uploadArea.addEventListener('click', ()=>fileInput.click());
['dragover','dragenter'].forEach(ev=>uploadArea.addEventListener(ev, e=>{
  e.preventDefault(); uploadArea.classList.add('drag');
}));
['dragleave','drop'].forEach(ev=>uploadArea.addEventListener(ev, e=>{
  e.preventDefault(); uploadArea.classList.remove('drag');
}));
uploadArea.addEventListener('drop', e=>{ e.preventDefault(); handleFiles(e.dataTransfer.files); });
fileInput.addEventListener('change', e=>{
  handleFiles(e.target.files);
  // Reset value so picking the same file again still fires 'change'
  e.target.value = '';
});

// Allow drag-and-drop directly onto the canvas area (invisible drop zone)
const canvasWrap = document.getElementById('canvasWrap');
['dragover','dragenter'].forEach(ev=>canvasWrap.addEventListener(ev, e=>{
  e.preventDefault(); e.dataTransfer.dropEffect = 'copy';
}));
canvasWrap.addEventListener('drop', e=>{
  e.preventDefault(); handleFiles(e.dataTransfer.files);
});

/* ---------------------------------------------------------
   DPI extraction from raster image binary data.
   Reads pHYs chunk (PNG) or JFIF/APP0 header (JPEG).
   Returns DPI as integer, or null if not found.
   --------------------------------------------------------- */
function extractDpiFromArrayBuffer(buf, mimeType){
  try {
    const view = new DataView(buf);
    // PNG: look for pHYs chunk
    if(mimeType === 'image/png' && buf.byteLength > 24){
      let offset = 8; // skip PNG signature
      while(offset < buf.byteLength - 12){
        const chunkLen = view.getUint32(offset);
        const c0 = view.getUint8(offset+4), c1 = view.getUint8(offset+5);
        const c2 = view.getUint8(offset+6), c3 = view.getUint8(offset+7);
        const chunkType = String.fromCharCode(c0, c1, c2, c3);
        if(chunkType === 'pHYs' && chunkLen === 9){
          const ppmX = view.getUint32(offset + 8);
          const unit = view.getUint8(offset + 16);
          if(unit === 1 && ppmX > 0) return Math.round(ppmX / 39.3701);
          return null;
        }
        if(chunkType === 'IDAT' || chunkType === 'IEND') break;
        offset += 12 + chunkLen;
      }
      return null;
    }
    // JPEG: look for JFIF APP0 marker
    if(mimeType === 'image/jpeg' && buf.byteLength > 20){
      if(view.getUint16(0) !== 0xFFD8) return null;
      let offset = 2;
      while(offset < Math.min(buf.byteLength - 2, 65536)){
        const marker = view.getUint16(offset);
        if(marker === 0xFFE0){ // APP0 - JFIF
          const id = String.fromCharCode(view.getUint8(offset+4), view.getUint8(offset+5),
            view.getUint8(offset+6), view.getUint8(offset+7));
          if(id === 'JFIF'){
            const units = view.getUint8(offset + 11);
            const xDensity = view.getUint16(offset + 12);
            if(units === 1 && xDensity > 0) return xDensity; // DPI
            if(units === 2 && xDensity > 0) return Math.round(xDensity * 2.54); // dots/cm → DPI
            return null;
          }
        }
        if(marker === 0xFFDA) break; // start of scan
        if((marker & 0xFF00) === 0xFF00){
          const segLen = view.getUint16(offset + 2);
          offset += 2 + segLen;
        } else { break; }
      }
      return null;
    }
  } catch(e){ /* ignore parse errors */ }
  return null;
}

/* ── EPS: extract embedded PDF stream ──
   Modern EPS files (from Illustrator, CorelDRAW, etc.) often contain a full
   PDF representation between %%BeginDocument / %%EndDocument or simply
   contain the %PDF- marker followed by valid PDF data. This function scans
   the raw bytes for the PDF signature and extracts the PDF portion. */
function _extractPdfFromEps(arrayBuf){
  const bytes = new Uint8Array(arrayBuf);
  // Look for %PDF- signature (hex: 25 50 44 46 2D)
  let pdfStart = -1;
  for(let i = 0; i < bytes.length - 5; i++){
    if(bytes[i]===0x25 && bytes[i+1]===0x50 && bytes[i+2]===0x44 &&
       bytes[i+3]===0x46 && bytes[i+4]===0x2D){
      pdfStart = i;
      break;
    }
  }
  if(pdfStart < 0) return null;
  // Look for %%EOF (the PDF end marker) searching backwards from end
  let pdfEnd = -1;
  for(let i = bytes.length - 6; i >= pdfStart; i--){
    if(bytes[i]===0x25 && bytes[i+1]===0x25 && bytes[i+2]===0x45 &&
       bytes[i+3]===0x4F && bytes[i+4]===0x46){
      pdfEnd = i + 5;
      // Include trailing whitespace/newline after %%EOF
      while(pdfEnd < bytes.length && (bytes[pdfEnd]===0x0A || bytes[pdfEnd]===0x0D)) pdfEnd++;
      break;
    }
  }
  if(pdfEnd < 0) pdfEnd = bytes.length;
  if(pdfEnd - pdfStart < 100) return null; // too small to be valid
  console.log(`[GSB] EPS: extracted embedded PDF (${pdfStart}..${pdfEnd}, ${pdfEnd - pdfStart} bytes)`);
  return arrayBuf.slice(pdfStart, pdfEnd);
}

/* ── EPS: client-side conversion via Ghostscript WASM (Web Worker) ──
   Called when _extractPdfFromEps returns null (no embedded PDF found).
   Loads @jspawn/ghostscript-wasm (~16 MB, cached by browser) inside a
   Web Worker so the UI stays responsive. Returns a PDF ArrayBuffer.
   No server, no auth, no upload — runs entirely in the browser. */
let _epsWorker = null;
let _epsConvertId = 0;
window._gsbConvertEps = (buf) => _convertEpsClient(buf);

function _convertEpsClient(arrayBuf){
  return new Promise(function(resolve, reject){
    // Lazy-create the worker
    if(!_epsWorker){
      try{
        _epsWorker = new Worker('eps-worker.js');
      }catch(e){
        reject(new Error('Web Worker kon niet gestart worden: '+e.message));
        return;
      }
    }
    const id = ++_epsConvertId;
    function handler(e){
      if(e.data.id !== id) return;
      if(e.data.type === 'status'){
        // Silently ignore worker status — main thread shows its own toast
        return;
      }
      _epsWorker.removeEventListener('message', handler);
      _epsWorker.removeEventListener('error', errHandler);
      if(e.data.type === 'error'){
        reject(new Error(e.data.msg));
      } else {
        resolve(e.data.pdf);  // ArrayBuffer
      }
    }
    function errHandler(e){
      _epsWorker.removeEventListener('message', handler);
      _epsWorker.removeEventListener('error', errHandler);
      reject(new Error('Worker fout: '+(e.message||'onbekend')));
    }
    _epsWorker.addEventListener('message', handler);
    _epsWorker.addEventListener('error', errHandler);
    // Transfer the buffer to the worker (zero-copy)
    _epsWorker.postMessage({ id:id, epsData:arrayBuf }, [arrayBuf]);
  });
}

function handleFiles(files){
  const fileArr = [...files];
  // Enable bulk mode for large uploads (>10 files)
  if(fileArr.length > 10){
    _bulkMode = true;
    _bulkCount = 0;
    showLogoLoading(`0 / ${fileArr.length} bestanden laden…`);
    let loaded = 0;
    const origHide = window._origHideLogoLoading || hideLogoLoading;
    if(!window._origHideLogoLoading) window._origHideLogoLoading = hideLogoLoading;
    // Override hideLogoLoading temporarily to track progress
    window.hideLogoLoading = hideLogoLoading = function(){
      loaded++;
      if(loaded < fileArr.length){
        showLogoLoading(`${loaded} / ${fileArr.length} bestanden laden…`);
      } else {
        window.hideLogoLoading = hideLogoLoading = origHide;
        origHide();
        _finishBulk();
        toast(`${loaded} bestanden toegevoegd`, 'success');
      }
    };
  }
  fileArr.forEach(file=>{
    const type = file.type;
    const ext = file.name.split('.').pop().toLowerCase();
    if(type==='image/svg+xml' || ext==='svg'){
      const reader = new FileReader();
      reader.onload = ev=>{
        showLogoLoading(`"${file.name}" laden…`);
        loadSvg(ev.target.result, file.name);
      };
      reader.readAsText(file);
    } else if(ext==='ai'){
      // AI files: try SVG first (some are SVG), then try PDF rendering.
      const reader = new FileReader();
      reader.onload = ev=>{
        showLogoLoading(`"${file.name}" laden…`);
        const text = ev.target.result;
        if(text.indexOf('<svg') !== -1){
          loadSvg(text, file.name);
        } else {
          // Re-read as ArrayBuffer for pdf.js
          const reader2 = new FileReader();
          reader2.onload = ev2=>loadPdfAsImage(ev2.target.result, file.name);
          reader2.readAsArrayBuffer(file);
        }
      };
      reader.readAsText(file);
    } else if(ext==='eps'){
      // EPS: try fast embedded-PDF extraction first, then full Ghostscript
      // WASM conversion in a Web Worker for EPS without embedded PDF.
      const reader = new FileReader();
      reader.onload = async ev=>{
        const buf = ev.target.result;
        const pdfBuf = _extractPdfFromEps(buf);
        if(pdfBuf){
          loadPdfAsImage(pdfBuf, file.name);
          return;
        }
        // No embedded PDF — convert client-side via Ghostscript WASM
        showLogoLoading('EPS wordt geconverteerd…');
        try {
          const convertedPdf = await _convertEpsClient(buf);
          hideLogoLoading();
          loadPdfAsImage(convertedPdf, file.name);
        } catch(err){
          hideLogoLoading();
          console.error('[GSB] EPS WASM conversion error:', err);
          toast(t('toastEpsFailed', err.message||'?'), 'warn', 8000);
        }
      };
      reader.readAsArrayBuffer(file);
    } else if(type==='application/pdf' || ext==='pdf'){
      const reader = new FileReader();
      reader.onload = ev=>loadPdfAsImage(ev.target.result, file.name);
      reader.readAsArrayBuffer(file);
    } else if(type.startsWith('image/')){
      // Read as ArrayBuffer to extract DPI metadata, then convert to object URL
      const reader = new FileReader();
      reader.onload = ev=>{
        const buf = ev.target.result;
        const dpi = extractDpiFromArrayBuffer(buf, type);
        const blob = new Blob([buf], { type });
        showLogoLoading(`"${file.name}" laden…`);
        // v2.58.1: data-URL i.p.v. blob-URL. loadRaster revoket de blob na het
        // laden; bleef het logo ongecropt (geen transparante rand), dan wees
        // de src van het canvas-object naar een dode blob en faalde ELKE kloon
        // (Vel vullen, aantallen, dupliceren, projectopslag).
        const fr2 = new FileReader();
        fr2.onload = e2 => loadRaster(e2.target.result, file.name, dpi);
        fr2.onerror = () => { hideLogoLoading(); toast(`${t('unsupportedFile')}: ${file.name}`, 'error'); };
        fr2.readAsDataURL(blob);
      };
      reader.readAsArrayBuffer(file);
    } else if(ext==='gsb' || ext==='json'){
      // GSB project file — import
      window.gsbImportProject(file);
    } else {
      toast(`${t('unsupportedFile')}: ${file.name}`, 'error');
    }
  });
}

function loadRaster(dataUrl, name, dpi){
  fabric.Image.fromURL(dataUrl, img=>{
    autoCropRaster(img, (cropped, cw, ch)=>{
      let targetMmW, targetMmH;
      if(dpi && dpi >= 72){
        // Use real-world size from DPI metadata
        targetMmW = (cw / dpi) * 25.4;
        targetMmH = (ch / dpi) * 25.4;
        [targetMmW, targetMmH] = fitImportToSheet(name, targetMmW, targetMmH);
        console.log(`[GSB] "${name}": DPI=${dpi}, real size=${targetMmW.toFixed(1)}×${targetMmH.toFixed(1)}mm (${cw}×${ch}px)`);
      } else {
        // No DPI info — use 25% of sheet width as fallback
        targetMmW = state.sheet.w * 0.25;
        targetMmH = targetMmW * (ch / cw);
      }
      placeImage(cropped, name, targetMmW, targetMmH, cw, ch);
      hideLogoLoading();
    }, { pxPerMm: (dpi && dpi >= 72) ? dpi / 25.4 : 0 });
    // Revoke object URL to free memory
    if(dataUrl.startsWith('blob:')) URL.revokeObjectURL(dataUrl);
  }, { crossOrigin:'anonymous' });
}

/* ============================================================
   PDF/AI LOADING
   ============================================================ */

/* ---------------------------------------------------------
   pdfToSvg — convert PDF/AI operator list to SVG paths.
   Used to create editable sub-paths for color extraction and
   recoloring. Gradient shading is NOT extracted (shapes get
   their current flat fill). The original PDF binary is stored
   separately for lossless export via pdf-lib embedPdf.
   --------------------------------------------------------- */
// Max paths before we bail out to raster — keeps import snappy
const PDF_MAX_SVG_PATHS = 500;

async function pdfToSvg(arrayBuffer){
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer, isEvalSupported: false }).promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 1 });
  const opList = await page.getOperatorList();
  const OPS = pdfjsLib.OPS;
  const W = viewport.width, H = viewport.height;

  // Verborgen Illustrator-lagen (optional content, v2.56.0): lees de
  // standaard-zichtbaarheid per laag uit de PDF. Content van lagen die
  // in Illustrator uit staan wordt in de operator-lus overgeslagen —
  // anders verschijnt die tóch in de builder én in de export.
  let ocConfig = null;
  try{ ocConfig = await pdf.getOptionalContentConfig(); }catch(_){ }

  // Color helpers
  function toHex(r,g,b){
    const h=v=>Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0');
    return '#'+h(r)+h(g)+h(b);
  }
  function cmykToHex(c,m,y,k){ return toHex(255*(1-c)*(1-k),255*(1-m)*(1-k),255*(1-y)*(1-k)); }
  function grayToHex(g){ const v=Math.round(g*255); return toHex(v,v,v); }
  function rgbArgsToHex(a){
    if(a instanceof Uint8ClampedArray) return toHex(a[0],a[1],a[2]);
    if(a[0]>1||a[1]>1||a[2]>1) return toHex(a[0],a[1],a[2]);
    return toHex(a[0]*255,a[1]*255,a[2]*255);
  }
  function fmtN(n){ return Math.round(n*1000)/1000; }

  // Flags — set when operators are encountered that pdfToSvg can't convert
  let hasGradients = false;
  let hasImages = false;

  // Graphics state
  let fillColor='#000000', strokeColor='#000000';
  let lineWidth=1, lineCap=0, lineJoin=0, miterLimit=10;
  let pathD='';
  const elements=[];
  let pathCount=0;
  const stateStack=[];
  const transformCountStack=[0];

  function pushGState(){
    stateStack.push({fillColor,strokeColor,lineWidth,lineCap,lineJoin,miterLimit});
    transformCountStack.push(0);
  }
  function popGState(){
    if(stateStack.length){
      const s=stateStack.pop();
      fillColor=s.fillColor; strokeColor=s.strokeColor;
      lineWidth=s.lineWidth; lineCap=s.lineCap;
      lineJoin=s.lineJoin; miterLimit=s.miterLimit;
    }
    const n=transformCountStack.pop()||0;
    for(let j=0;j<n;j++) elements.push('</g>');
  }

  let tooManyPaths = false;

  function emitPath(doFill,doStroke,rule){
    if(!pathD.trim()){ pathD=''; return; }
    if(tooManyPaths){ pathD=''; return; } // bail-out: skip remaining paths
    const attrs=[`d="${pathD.trim()}"`];
    if(doFill){
      attrs.push(`fill="${fillColor}"`);
      if(rule==='evenodd') attrs.push(`fill-rule="evenodd"`);
    } else { attrs.push(`fill="none"`); }
    if(doStroke){
      attrs.push(`stroke="${strokeColor}"`);
      attrs.push(`stroke-width="${fmtN(lineWidth)}"`);
      const capMap=['butt','round','square'];
      const joinMap=['miter','round','bevel'];
      if(lineCap) attrs.push(`stroke-linecap="${capMap[lineCap]}"`);
      if(lineJoin) attrs.push(`stroke-linejoin="${joinMap[lineJoin]}"`);
      if(miterLimit!==10) attrs.push(`stroke-miterlimit="${fmtN(miterLimit)}"`);
    }
    elements.push(`<path ${attrs.join(' ')}/>`);
    pathCount++; pathD='';
    if(pathCount >= PDF_MAX_SVG_PATHS){ tooManyPaths = true; }
  }

  let clipCount=0;
  const textFillColors=[]; // capture fill color at each showText call

  // Expand pdf.js 3.x batched constructPath operator
  // Y-flip helper: converts PDF Y-up to SVG Y-down coordinates
  const yF = (y) => H - y;

  // Current-point tracking (PDF coords, Y-up) — nodig voor curveTo2.
  // KRITIEK (v2.56.5): PDF-operator `v` (curveTo2) betekent "eerste
  // controlepunt = huidig punt". Het SVG-shorthand `S` betekent iets
  // ánders: "eerste controlepunt = spiegeling van het vorige controle-
  // punt". Na een gewone C-curve levert dat een verkeerd controlepunt
  // op → rare punten/uitstulpingen in het pad (o.a. de N van KNMV).
  // Daarom schrijven we curveTo2 nu uit als expliciete C met het
  // huidige punt als eerste controlepunt. Bron: ISO 32000 §8.5.2.2.
  let curX=0, curY=0, subX=0, subY=0;

  function expandConstructPath(ops,coords){
    let ci=0, d='';
    for(let j=0;j<ops.length;j++){
      const sub=ops[j];
      switch(sub){
        case OPS.moveTo:
          d+=`M${fmtN(coords[ci])} ${fmtN(yF(coords[ci+1]))} `;
          curX=coords[ci]; curY=coords[ci+1]; subX=curX; subY=curY;
          ci+=2; break;
        case OPS.lineTo:
          d+=`L${fmtN(coords[ci])} ${fmtN(yF(coords[ci+1]))} `;
          curX=coords[ci]; curY=coords[ci+1];
          ci+=2; break;
        case OPS.curveTo:
          d+=`C${fmtN(coords[ci])} ${fmtN(yF(coords[ci+1]))} ${fmtN(coords[ci+2])} ${fmtN(yF(coords[ci+3]))} ${fmtN(coords[ci+4])} ${fmtN(yF(coords[ci+5]))} `;
          curX=coords[ci+4]; curY=coords[ci+5];
          ci+=6; break;
        case OPS.curveTo2:
          // PDF `v`: cp1 = huidig punt, cp2 = (x2,y2), eind = (x3,y3)
          d+=`C${fmtN(curX)} ${fmtN(yF(curY))} ${fmtN(coords[ci])} ${fmtN(yF(coords[ci+1]))} ${fmtN(coords[ci+2])} ${fmtN(yF(coords[ci+3]))} `;
          curX=coords[ci+2]; curY=coords[ci+3];
          ci+=4; break;
        case OPS.curveTo3:
          d+=`C${fmtN(coords[ci])} ${fmtN(yF(coords[ci+1]))} ${fmtN(coords[ci+2])} ${fmtN(yF(coords[ci+3]))} ${fmtN(coords[ci+2])} ${fmtN(yF(coords[ci+3]))} `;
          curX=coords[ci+2]; curY=coords[ci+3];
          ci+=4; break;
        case OPS.closePath:
          d+='Z ';
          curX=subX; curY=subY;
          break;
        case OPS.rectangle: {
          const rx=coords[ci],ry=coords[ci+1],rw=coords[ci+2],rh=coords[ci+3];
          d+=`M${fmtN(rx)} ${fmtN(yF(ry))} L${fmtN(rx+rw)} ${fmtN(yF(ry))} L${fmtN(rx+rw)} ${fmtN(yF(ry+rh))} L${fmtN(rx)} ${fmtN(yF(ry+rh))} Z `;
          curX=rx; curY=ry; subX=rx; subY=ry;
          ci+=4; break;
        }
        default: break;
      }
    }
    return d;
  }

  // Process operator list — bail out early if too many paths
  let ocHidden = 0; // >0 = binnen content van een verborgen laag (OCG)
  for(let i=0;i<opList.fnArray.length;i++){
    if(tooManyPaths) break; // early exit: skip remaining operators entirely
    const fn=opList.fnArray[i], args=opList.argsArray[i];
    // Lagen-administratie: BDC /OC van een verborgen laag → alles tot de
    // bijbehorende EMC overslaan (genest meetellen). save/restore blijven
    // verwerkt zodat de <g>-balans in de SVG klopt, en showText krijgt een
    // markering zodat de tekst-extractie hieronder synchroon blijft én
    // tekst uit verborgen lagen overslaat.
    if(fn === OPS.beginMarkedContentProps){
      if(ocHidden > 0){ ocHidden++; }
      else if(ocConfig && args && args[0] === 'OC' && args[1]){
        let vis = true;
        try{ vis = ocConfig.isVisible(args[1]); }catch(_){ }
        if(vis === false) ocHidden = 1;
      }
      continue;
    }
    if(fn === OPS.beginMarkedContent){ if(ocHidden > 0) ocHidden++; continue; }
    if(fn === OPS.endMarkedContent){ if(ocHidden > 0) ocHidden--; continue; }
    if(ocHidden > 0){
      if(fn === OPS.save){ pushGState(); elements.push('<g>'); }
      else if(fn === OPS.restore){ popGState(); elements.push('</g>'); }
      else if(fn === OPS.showText || fn === OPS.showSpacedText ||
              fn === OPS.nextLineShowText || fn === OPS.nextLineSetSpacingShowText){
        textFillColors.push('__gsbHiddenLayer');
      }
      continue;
    }
    switch(fn){
      case OPS.save: pushGState(); elements.push('<g>'); break;
      case OPS.restore: popGState(); elements.push('</g>'); break;
      case OPS.transform: {
        const[a,b,c,d,e,f]=args;
        // Convert PDF matrix to SVG coordinates: M_svg = F * M_pdf * F^-1
        // where F = translate(0,H) scale(1,-1)
        const a2=a, b2=-b, c2=-c, d2=d;
        const e2=c*H+e, f2=-d*H+H-f;
        elements.push(`<g transform="matrix(${fmtN(a2)},${fmtN(b2)},${fmtN(c2)},${fmtN(d2)},${fmtN(e2)},${fmtN(f2)})">`);
        if(transformCountStack.length) transformCountStack[transformCountStack.length-1]++;
        break;
      }
      case OPS.constructPath: pathD+=expandConstructPath(args[0],args[1]); break;
      case OPS.moveTo: pathD+=`M${fmtN(args[0])} ${fmtN(yF(args[1]))} `; curX=args[0]; curY=args[1]; subX=curX; subY=curY; break;
      case OPS.lineTo: pathD+=`L${fmtN(args[0])} ${fmtN(yF(args[1]))} `; curX=args[0]; curY=args[1]; break;
      case OPS.curveTo: pathD+=`C${fmtN(args[0])} ${fmtN(yF(args[1]))} ${fmtN(args[2])} ${fmtN(yF(args[3]))} ${fmtN(args[4])} ${fmtN(yF(args[5]))} `; curX=args[4]; curY=args[5]; break;
      // PDF `v` (curveTo2): cp1 = huidig punt — expliciete C, géén SVG `S` (zie toelichting bij expandConstructPath)
      case OPS.curveTo2: pathD+=`C${fmtN(curX)} ${fmtN(yF(curY))} ${fmtN(args[0])} ${fmtN(yF(args[1]))} ${fmtN(args[2])} ${fmtN(yF(args[3]))} `; curX=args[2]; curY=args[3]; break;
      case OPS.curveTo3: pathD+=`C${fmtN(args[0])} ${fmtN(yF(args[1]))} ${fmtN(args[2])} ${fmtN(yF(args[3]))} ${fmtN(args[2])} ${fmtN(yF(args[3]))} `; curX=args[2]; curY=args[3]; break;
      case OPS.closePath: pathD+='Z '; curX=subX; curY=subY; break;
      case OPS.rectangle: {
        const[rx,ry,rw,rh]=args;
        pathD+=`M${fmtN(rx)} ${fmtN(yF(ry))} L${fmtN(rx+rw)} ${fmtN(yF(ry))} L${fmtN(rx+rw)} ${fmtN(yF(ry+rh))} L${fmtN(rx)} ${fmtN(yF(ry+rh))} Z `;
        curX=rx; curY=ry; subX=rx; subY=ry;
        break;
      }
      // Colors
      case OPS.setFillRGBColor: fillColor=rgbArgsToHex(args); break;
      case OPS.setStrokeRGBColor: strokeColor=rgbArgsToHex(args); break;
      case OPS.setFillCMYKColor: fillColor=cmykToHex(args[0],args[1],args[2],args[3]); break;
      case OPS.setStrokeCMYKColor: strokeColor=cmykToHex(args[0],args[1],args[2],args[3]); break;
      case OPS.setFillGray: fillColor=grayToHex(args[0]); break;
      case OPS.setStrokeGray: strokeColor=grayToHex(args[0]); break;
      case OPS.setFillColor:
        if(args.length>=4) fillColor=cmykToHex(args[0],args[1],args[2],args[3]);
        else if(args.length>=3) fillColor=rgbArgsToHex(args);
        else if(args.length===1) fillColor=grayToHex(args[0]);
        break;
      case OPS.setStrokeColor:
        if(args.length>=4) strokeColor=cmykToHex(args[0],args[1],args[2],args[3]);
        else if(args.length>=3) strokeColor=rgbArgsToHex(args);
        else if(args.length===1) strokeColor=grayToHex(args[0]);
        break;
      case OPS.setFillColorN:
        if(args.length>=4&&typeof args[0]==='number') fillColor=cmykToHex(args[0],args[1],args[2],args[3]);
        else if(args.length>=3&&typeof args[0]==='number') fillColor=rgbArgsToHex(args);
        else if(args.length===1&&typeof args[0]==='number') fillColor=grayToHex(args[0]);
        else hasGradients=true; // non-numeric args = gradient/pattern reference
        break;
      case OPS.setStrokeColorN:
        if(args.length>=4&&typeof args[0]==='number') strokeColor=cmykToHex(args[0],args[1],args[2],args[3]);
        else if(args.length>=3&&typeof args[0]==='number') strokeColor=rgbArgsToHex(args);
        else if(args.length===1&&typeof args[0]==='number') strokeColor=grayToHex(args[0]);
        else hasGradients=true;
        break;
      // Line properties
      case OPS.setLineWidth: lineWidth=args[0]; break;
      case OPS.setLineCap: lineCap=args[0]; break;
      case OPS.setLineJoin: lineJoin=args[0]; break;
      case OPS.setMiterLimit: miterLimit=args[0]; break;
      // Path painting
      // (v2.56.1) De oude regel "eerste witte paginavullende rechthoek =
      // artboard-achtergrond → weggooien" is bewust verwijderd. Een geverfd
      // wit (of gekleurd) achtervlak is een bewuste ontwerpkeuze en moet
      // blijven staan — precies zoals de raster-route dat ook doet (die
      // verwijdert alleen échte transparantie). De regel was bovendien
      // willekeurig: hij raakte alleen 'fill', niet 'eoFill', waardoor
      // identieke bestanden zich verschillend gedroegen. Grote witte
      // vlakken krijgen wél de wit-inkt-waarschuwing in de samenvatting.
      case OPS.fill: emitPath(true,false,'nonzero'); break;
      case OPS.eoFill: emitPath(true,false,'evenodd'); break;
      case OPS.stroke: emitPath(false,true,null); break;
      case OPS.fillStroke: emitPath(true,true,'nonzero'); break;
      case OPS.eoFillStroke: emitPath(true,true,'evenodd'); break;
      case OPS.endPath: pathD=''; break;
      case OPS.closeStroke: pathD+='Z '; curX=subX; curY=subY; emitPath(false,true,null); break;
      // Clipping — skip full-page clip rectangles (they serve no purpose
      // in SVG and cause masking artifacts after autoCropSvg adjusts the viewBox)
      case OPS.clip: case OPS.eoClip:
        if(pathD.trim()){
          // Detect full-page clip rectangle: M x0 y0 L x1 y0 L x1 y1 L x0 y1 Z
          let isFullPageClip = false;
          const clipMatch = pathD.trim().match(/^M([\d.\-]+)\s+([\d.\-]+)\s+L([\d.\-]+)\s+([\d.\-]+)\s+L([\d.\-]+)\s+([\d.\-]+)\s+L([\d.\-]+)\s+([\d.\-]+)\s+Z\s*$/);
          if(clipMatch){
            const cxs=[+clipMatch[1],+clipMatch[3],+clipMatch[5],+clipMatch[7]];
            const cys=[+clipMatch[2],+clipMatch[4],+clipMatch[6],+clipMatch[8]];
            const cw=Math.max(...cxs)-Math.min(...cxs), ch=Math.max(...cys)-Math.min(...cys);
            if(cw >= W*0.95 && ch >= H*0.95) isFullPageClip = true;
          }
          if(isFullPageClip){
            pathD=''; // Skip — full-page clip is redundant
          } else {
            const clipId='clip'+(++clipCount);
            const rule=fn===OPS.eoClip?' clip-rule="evenodd"':'';
            elements.push(`<clipPath id="${clipId}"><path d="${pathD.trim()}"${rule}/></clipPath>`);
            elements.push(`<g clip-path="url(#${clipId})">`);
            if(transformCountStack.length) transformCountStack[transformCountStack.length-1]++;
            pathD='';
          }
        }
        break;
      // Embedded images — can't convert to SVG paths, must use raster
      case OPS.paintImageXObject:
      case OPS.paintInlineImageXObject:
      case OPS.paintInlineImageXObjectGroup:
      case OPS.paintImageXObjectRepeat:
      // v2.56.7 FIX: stencil-masks (/ImageMask true in de PDF) zijn OOK
      // afbeeldingen. pdf.js levert die als paintImageMask*-operators en
      // die ontbraken hier. Gevolg: pdfToSvg zag zo'n bestand als "puur
      // vector" (PATH A), terwijl de bitmap niet in de SVG terechtkomt —
      // het logo verdween zonder melding. Illustrator maakt een stencil-
      // mask van elk 1-bits zwart-wit beeld, dus dit komt vaak voor bij
      // ingescande/getracede klantlogo's.
      case OPS.paintImageMaskXObject:
      case OPS.paintImageMaskXObjectGroup:
      case OPS.paintImageMaskXObjectRepeat:
      case OPS.paintSolidColorImageMask:
        hasImages=true;
        break;
      // Gradient shading fill — just flag it, don't try to extract colors
      case OPS.shadingFill:
        hasGradients=true;
        break;
      // Track fill color at text rendering points
      case OPS.showText: case OPS.showSpacedText:
      case OPS.nextLineShowText: case OPS.nextLineSetSpacingShowText:
        textFillColors.push(fillColor);
        break;
      default: break;
    }
  }

  // ── Extract text content (catches glyphs not converted to outlines) ──
  let textElements = [];
  try {
    const textContent = await page.getTextContent();
    let textIdx = 0;
    for(const item of textContent.items){
      // Always increment textIdx to stay in sync with showText operator list,
      // even for empty/skipped items (they still have a showText in the oplist)
      if(!item.str || !item.str.trim()){ textIdx++; continue; }
      // Tekst uit een verborgen laag → overslaan (markering uit de operator-lus)
      if(textFillColors[textIdx] === '__gsbHiddenLayer'){ textIdx++; continue; }
      // item.transform = [scaleX, skewY, skewX, scaleY, tx, ty] in PDF coords (origin bottom-left, Y up)
      const [a, b, c, d, tx, ty] = item.transform;
      const fontSize = Math.sqrt(a*a + b*b);
      if(fontSize < 0.5){ textIdx++; continue; } // skip invisible text
      // Use tracked fill color from operator list (matches showText call order)
      const color = textFillColors[textIdx] || fillColor;
      textIdx++;
      // Parse font name from PDF (e.g. "IJJTJI+MyriadPro-Bold" → "Myriad Pro")
      let fontFamily = 'sans-serif';
      const isBold = item.fontName && /bold/i.test(item.fontName);
      const isItalic = item.fontName && /italic|oblique/i.test(item.fontName);
      if(item.fontName){
        // Strip subset prefix (6 uppercase letters + "+")
        let baseName = item.fontName.replace(/^[A-Z]{6}\+/, '');
        // Strip style suffixes
        baseName = baseName.replace(/[-,](Bold|Italic|Regular|Medium|Light|Book|Heavy|Black|Roman|Oblique|Semibold|SemiBold|ExtraBold|Condensed|Cond)+$/gi, '');
        // Convert PostScript names to CSS-friendly names
        // "MyriadPro" → "Myriad Pro", "TimesNewRomanPSMT" → "Times New Roman"
        baseName = baseName
          .replace(/Pro$/, ' Pro')
          .replace(/([a-z])([A-Z])/g, '$1 $2')
          .replace(/PSMT$/, '')
          .replace(/MT$/, '')
          .trim();
        // v2.57.0: ENKELE aanhalingstekens. Dubbele quotes binnen een
        // XML-attribuut dat zelf met dubbele quotes staat, maken de SVG
        // ongeldig ("attributes construct error") — de strikte parser in de
        // export struikelde daarover. CSS accepteert beide vormen.
        if(baseName) fontFamily = `'${baseName}', sans-serif`;
      }
      const fontWeight = isBold ? ' font-weight="700"' : '';
      const fontStyle = isItalic ? ' font-style="italic"' : '';
      // Convert text position from PDF (Y-up) to SVG (Y-down) coordinates
      const escaped = item.str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      textElements.push(
        `<text transform="translate(${fmtN(tx)},${fmtN(yF(ty))})"` +
        ` font-size="${fmtN(fontSize)}"${fontWeight}${fontStyle}` +
        ` fill="${color}"` +
        ` font-family="${fontFamily}"` +
        `>${escaped}</text>`
      );
    }
  } catch(e){
    console.warn('[GSB] pdfToSvg: text extraction failed:', e);
  }

  // ── Openstaande <g> sluiten (v2.57.0) ───────────────────────────────
  // Een PDF mag een transform (cm) doen zonder omringende q/Q — cairo doet
  // dat standaard met de y-flip aan het begin van de pagina. pdfToSvg opent
  // dan wél een <g transform="…"> maar krijgt nooit de bijbehorende restore,
  // dus de SVG-string eindigt met een ongesloten groep.
  //
  // Waarom dat lang onzichtbaar bleef: fabric's parser is tolerant en zette
  // het logo gewoon goed op het canvas. De PDF-export parseert de bron
  // stríkt (DOMParser met 'image/svg+xml'), kreeg een parse error, en viel
  // terug op raster. Resultaat: op het scherm vector, in de PDF een bitmap —
  // zonder dat iemand een foutmelding zag.
  {
    let openG = 0;
    for(const el of elements){
      if(/^<g[\s>]/.test(el)) openG++;
      else if(el === '</g>') openG--;
    }
    if(openG > 0){
      console.warn(`[GSB] pdfToSvg: ${openG} niet-gesloten <g> aangevuld (PDF met cm zonder q/Q)`);
      for(let i = 0; i < openG; i++) elements.push('</g>');
    } else if(openG < 0){
      console.warn(`[GSB] pdfToSvg: ${-openG} overtollige </g> verwijderd`);
      for(let i = 0; i < -openG; i++){
        const j = elements.lastIndexOf('</g>');
        if(j === -1) break;
        elements.splice(j, 1);
      }
    }
  }

  // Build SVG — coordinates are already converted from PDF (Y-up) to SVG (Y-down)
  const svgText=[
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmtN(W)} ${fmtN(H)}" width="${fmtN(W)}pt" height="${fmtN(H)}pt">`,
    ...elements,
    ...textElements,
    '</svg>'
  ].join('\n');

  // Strikte controle: de export parseert deze bron met DOMParser en valt bij
  // een fout stilzwijgend terug op raster. Liever hier luid klagen.
  try {
    const _chk = new DOMParser().parseFromString(svgText, 'image/svg+xml');
    const _err = _chk.querySelector('parsererror');
    if(_err) console.error('[GSB] pdfToSvg: ONGELDIGE SVG — export valt terug op raster:',
                           _err.textContent.replace(/\s+/g, ' ').slice(0, 200));
  } catch(_){ }

  const hasText = textElements.length > 0 || textFillColors.length > 0;
  console.log(`[GSB] pdfToSvg: ${pathCount} paths, ${textElements.length} text items, hasText=${hasText}, hasGradients=${hasGradients}, hasImages=${hasImages}, tooManyPaths=${tooManyPaths}, SVG ${svgText.length} chars`);
  return { svgText, pathCount, hasGradients, hasImages, hasText, tooManyPaths, pageW: W, pageH: H };
}

/* ============================================================
   HI-FI VECTOR-ROUTE (pdf.js SVGGraphics) — v2.50.0
   ------------------------------------------------------------
   Voor PDF/AI-bestanden die pdfToSvg niet aankan (gradients,
   ingesloten afbeeldingen, Illustrator-lagen, live tekst) proberen
   we pdf.js' ingebouwde PDF→SVG-renderer (SVGGraphics, aanwezig
   t/m pdf.js 3.11.x). Die ondersteunt wél gradients (lineair en
   radiaal → echte SVG-gradients), afbeeldingen (als data-URI) en
   laag-content.

   LIVE TEKST IN LOGO'S: SVGGraphics schrijft tekst als <text>/
   <tspan> met verwijzing naar ingebedde fonts — dat kan svg2pdf
   (de vector-export) niet aan. Daarom zetten we hier elke glyph om
   naar échte contouren (paths) via opentype.js, op basis van de
   door pdf.js herbouwde fontdata (fontExtraProperties). De tspan
   bevat per glyph een x-positie en het fontChar-teken dat 1-op-1
   in de cmap van het herbouwde font zit. Lukt de omzetting niet
   volledig → geen vector-route (fallback).
   (Live tekst uit de TEKSTEDITOR gaat niet via deze route; die
   wordt al bij het aanmaken via opentype.js naar paden omgezet en
   exporteert als vector via Track 1.)

   ZELF-CONTROLE (de sleutel van deze route): de resulterende SVG
   wordt door de browser gerasterd en pixel-voor-pixel vergeleken
   met de pdf.js canvas-referentie — exact het beeld dat op het vel
   staat. Alleen bij een match krijgt het object een _svgSource en
   gaat de export via Track 1 (svg2pdf → echte vector). Bij elke
   twijfel: stille fallback naar het bestaande gedrag (embedPdf of
   300 DPI raster). Deze route kan dus geen stille fouten
   introduceren — hooguit een gemiste vector-kans.
   Bekende bewuste fallbacks: mesh-gradients, tiling patterns,
   stencil-masks (svg:mask), verticale tekst, Type3-fonts.
   Verborgen Illustrator-lagen worden sinds v2.56.0 vóór SVGGraphics
   uit de operator-lijst gefilterd (zelfde zichtbaarheid als de
   pdf.js-referentie) — die blokkeren de route dus niet meer.
   ============================================================ */
const HIFI_MAX_SVG_BYTES  = 8 * 1024 * 1024; // >8MB SVG → onpraktisch (opslag/export)
const HIFI_DIFF_MAX_RATIO = 0.005;           // max 0,5% afwijkende pixels
const HIFI_DIFF_CHANNEL   = 40;              // kanaalverschil vanaf wanneer een pixel 'afwijkt'
const HIFI_CMP_MAX_PX     = 1600;            // vergelijkingsresolutie (langste zijde) — hoog genoeg om AA-randruis onder de drempel te houden bij tekstrijke bestanden
const HIFI_MASK_DPI       = 300;             // resolutie waarop een stencil-mask wordt vastgelegd
const HIFI_MASK_MAX_PX    = 4000;            // cap op de scherpe render van het maskgebied
const HIFI_MASK_SCAN_PX   = 600;             // lage-res zoekpass om het maskgebied af te bakenen

/* Zet alle <text>/<tspan> elementen in de SVGGraphics-uitvoer om naar
   <path> contouren met opentype.js. Gooit een Error zodra iets niet
   1-op-1 kan — de aanroeper valt dan terug op raster/embedPdf. */
function _hifiOutlineText(svgRoot, commonObjs){
  const SVGNS = 'http://www.w3.org/2000/svg';
  const texts = Array.from(svgRoot.querySelectorAll('text'));
  if(!texts.length) return 0;
  if(typeof opentype === 'undefined' || !opentype.parse)
    throw new Error('opentype.js niet geladen');

  const fontCache = new Map(); // loadedName → opentype.Font | null
  function getOtFont(loadedName){
    if(fontCache.has(loadedName)) return fontCache.get(loadedName);
    let ot = null;
    try{
      const fontObj = commonObjs.get(loadedName);
      if(fontObj && fontObj.data && fontObj.data.length){
        const u8 = fontObj.data;
        ot = opentype.parse(u8.buffer.slice(u8.byteOffset, u8.byteOffset + u8.byteLength));
      }
    }catch(e){
      console.warn('[GSB HiFi] fontdata onbruikbaar voor', loadedName, e);
      ot = null;
    }
    fontCache.set(loadedName, ot);
    return ot;
  }

  let glyphCount = 0;
  const doc = svgRoot.ownerDocument;
  for(const txt of texts){
    const g = doc.createElementNS(SVGNS, 'svg:g');
    const tf = txt.getAttribute('transform');
    if(tf) g.setAttribute('transform', tf);

    for(const tspan of Array.from(txt.children)){
      if(tspan.localName !== 'tspan') throw new Error('onverwacht element in tekst: ' + tspan.localName);
      const chars = Array.from(tspan.textContent || '');
      if(!chars.length) continue;

      const yVals = (tspan.getAttribute('y') || '0').trim().split(/\s+/);
      if(yVals.length > 1) throw new Error('verticale tekst wordt niet ondersteund');
      const y = parseFloat(yVals[0]) || 0;

      const xs = (tspan.getAttribute('x') || '').trim().split(/\s+/).map(Number);
      if(xs.length !== chars.length || xs.some(v => !isFinite(v)))
        throw new Error('glyph-posities lopen niet synchroon met tekens');

      const fs = parseFloat(tspan.getAttribute('font-size')) || 0;
      if(!(fs > 0)) continue;

      const fam = tspan.getAttribute('font-family') || '';
      const ot = getOtFont(fam);
      if(!ot) throw new Error('geen bruikbare fontdata (' + fam + ')');

      // NB: bewust NIET opentype's toPathData() — die bevat een
      // optimalisatie-bug die bij bepaalde coördinaten NaN produceert.
      // We serialiseren de path-commands zelf, met NaN-guard.
      const fmt = v => {
        if(!isFinite(v)) throw new Error('ongeldige coördinaat in glyph-pad');
        return Math.round(v * 1000) / 1000;
      };
      let d = '';
      for(let i = 0; i < chars.length; i++){
        const ch = chars[i];
        const glyph = ot.charToGlyph(ch);
        // .notdef terwijl het teken geen spatie is = encoding-mismatch
        if((!glyph || glyph.index === 0) && ch.trim())
          throw new Error('glyph ontbreekt in font (encoding-mismatch)');
        if(!glyph) continue;
        // opentype tekent — net als de browser — met de baseline op y en
        // Y-as omlaag; binnen de scale(…, -1) van het tekst-element is dat
        // exact equivalent aan de oorspronkelijke <text>-rendering.
        const gp = glyph.getPath(xs[i], y, fs);
        for(const c of gp.commands){
          if(c.type === 'M')      d += `M${fmt(c.x)} ${fmt(c.y)}`;
          else if(c.type === 'L') d += `L${fmt(c.x)} ${fmt(c.y)}`;
          else if(c.type === 'Q') d += `Q${fmt(c.x1)} ${fmt(c.y1)} ${fmt(c.x)} ${fmt(c.y)}`;
          else if(c.type === 'C') d += `C${fmt(c.x1)} ${fmt(c.y1)} ${fmt(c.x2)} ${fmt(c.y2)} ${fmt(c.x)} ${fmt(c.y)}`;
          else if(c.type === 'Z') d += 'Z';
        }
        glyphCount++;
      }
      if(!d.trim()) continue;

      const path = doc.createElementNS(SVGNS, 'svg:path');
      path.setAttribute('d', d.trim());
      // Neem alle presentatie-attributen over (fill, opacity, stroke, …)
      for(const attr of Array.from(tspan.attributes)){
        if(/^(x|y|font-family|font-size|font-style|font-weight)$/.test(attr.name)) continue;
        if(attr.name.indexOf('xml:') === 0) continue;
        if(attr.value !== '') path.setAttribute(attr.name, attr.value);
      }
      if(!path.getAttribute('fill')) path.setAttribute('fill', '#000000');
      g.appendChild(path);
    }

    if(g.childNodes.length) txt.parentNode.replaceChild(g, txt);
    else txt.parentNode.removeChild(txt);
  }
  return glyphCount;
}

/* ── Stencil-masks omzetten naar gewone <image>-elementen (v2.56.9) ──
   SVGGraphics geeft een PDF-afbeelding met /ImageMask true terug als
   <mask><image/></mask> plus een <rect fill="kleur" mask="url(#…)"/>.
   Dat rendert prima in een browser, maar svg2pdf kent <mask> niet en laat
   het hele blok vallen — de bitmap verdween dan uit de export terwijl de
   rest van het bestand wél vector was.

   Deze stap bakt zo'n mask één keer plat tot een gewone <image> met een
   data-URI (die neemt svg2pdf wél mee, mits via xlink:href). De vectorpaden
   in hetzelfde bestand blijven dus gewoon vector.

   De plaatsing wordt niet uitgerekend maar gemeten: het gemaskeerde element
   wordt in isolatie gerenderd, de zichtbare bbox opgemeten, en het
   resultaat teruggezet met de inverse van de ouder-CTM. Zo hoeft deze code
   niets te weten van maskUnits, geneste transforms of de y-flip van PDF. */
async function _hifiRenderSvgToCanvas(svgText, w, h){
  // Blob-URL i.p.v. een base64 data-URI: btoa(unescape(encodeURIComponent(…)))
  // over enkele megabytes SVG kost het dubbele en levert niets extra's op.
  const url = URL.createObjectURL(new Blob([svgText], { type: 'image/svg+xml' }));
  try {
    const img = new Image();
    await new Promise((res, rej)=>{
      img.onload = res;
      img.onerror = ()=>rej(new Error('deel-SVG rendert niet'));
      img.src = url;
    });
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    c.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0, c.width, c.height);
    return c;
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function _hifiBakeMasks(svgRoot){
  const SVGNS = 'http://www.w3.org/2000/svg';
  const XLINK = 'http://www.w3.org/1999/xlink';
  const doc = svgRoot.ownerDocument;

  const masked = [...svgRoot.querySelectorAll('[mask]')].filter(el=>{
    const m = /url\(#([^)]+)\)/.exec(el.getAttribute('mask') || '');
    return m && svgRoot.querySelector('mask[id="' + m[1] + '"]');
  });
  if(!masked.length) return 0;

  const vb = (svgRoot.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
  if(vb.length !== 4 || vb.some(v => !isFinite(v)))
    throw new Error('geen bruikbare viewBox voor mask-bake');
  const [vbX, vbY, vbW, vbH] = vb;

  let scale = HIFI_MASK_DPI / 72;
  if(Math.max(vbW, vbH) * scale > HIFI_MASK_MAX_PX) scale = HIFI_MASK_MAX_PX / Math.max(vbW, vbH);

  // Meet-DOM: viewport == viewBox, zodat getCTM in viewBox-eenheden rekent.
  const host = doc.createElement('div');
  host.setAttribute('style', 'position:absolute;left:-99999px;top:0;width:1px;height:1px;overflow:hidden');
  doc.body.appendChild(host);
  try {
    const measure = svgRoot.cloneNode(true);
    measure.setAttribute('width', String(vbW));
    measure.setAttribute('height', String(vbH));
    host.appendChild(measure);

    const all  = [...svgRoot.querySelectorAll('*')];
    const allM = [...measure.querySelectorAll('*')];
    if(all.length !== allM.length) throw new Error('mask-bake: DOM-kopie loopt niet synchroon');

    let baked = 0;
    for(const el of masked){
      const idx = all.indexOf(el);
      const elM = allM[idx];
      if(idx < 0 || !elM) throw new Error('mask-bake: element niet terug te vinden');

      // Solo-render: alleen dit element tekenen; definities blijven staan.
      const solo = svgRoot.cloneNode(true);
      solo.setAttribute('width', String(vbW));
      solo.setAttribute('height', String(vbH));
      // LET OP: soloAll moet dezelfde index-volgorde houden als `all`, dus
      // eerst het doelelement vastpakken en pas daarna opschonen.
      const soloAll = [...solo.querySelectorAll('*')];
      const keep = new Set();
      for(let n = soloAll[idx]; n && n !== solo; n = n.parentNode) keep.add(n);
      // Andere mask-definities weggooien: die dragen elk hun eigen (grote)
      // data-URI, en per solo-render serialiseren we de hele boom.
      const usedId = /url\(#([^)]+)\)/.exec(el.getAttribute('mask'))[1];
      for(const m of [...solo.querySelectorAll('mask')])
        if(m.getAttribute('id') !== usedId && !keep.has(m)) m.parentNode.removeChild(m);
      for(const n of soloAll){
        if(keep.has(n) || !n.parentNode) continue;
        if(n.closest('defs, mask, clipPath, pattern, marker, symbol')) continue;
        if(keep.has(n.parentNode) || n.parentNode === solo) n.parentNode.removeChild(n);
      }

      // PASS 1 — grof zoeken waar dit element staat, op lage resolutie.
      // getImageData over een volledige 300 DPI-pagina kost ruim een seconde;
      // op ~600px is dat verwaarloosbaar en even nauwkeurig genoeg om het
      // gebied af te bakenen.
      const soloTxt = new XMLSerializer().serializeToString(solo);
      const scanScale = Math.min(1, HIFI_MASK_SCAN_PX / Math.max(vbW, vbH));
      const scan = await _hifiRenderSvgToCanvas(soloTxt, vbW * scanScale, vbH * scanScale);
      const spx = scan.getContext('2d', { willReadFrequently: true })
                      .getImageData(0, 0, scan.width, scan.height).data;
      let mnX = scan.width, mnY = scan.height, mxX = -1, mxY = -1;
      for(let y = 0; y < scan.height; y++) for(let x = 0; x < scan.width; x++){
        if(spx[(y * scan.width + x) * 4 + 3] > 2){
          if(x<mnX)mnX=x; if(x>mxX)mxX=x; if(y<mnY)mnY=y; if(y>mxY)mxY=y;
        }
      }
      if(mxX < mnX){ el.parentNode.removeChild(el); continue; } // niets zichtbaar

      // Marge van 2 scanpixels zodat anti-aliasing aan de rand niet wegvalt.
      // De marge is transparant en verschuift niets: de <image> krijgt exact
      // deze rechthoek als plaatsing mee.
      const bx = Math.max(vbX,       vbX + (mnX - 2) / scanScale);
      const by = Math.max(vbY,       vbY + (mnY - 2) / scanScale);
      const bxe = Math.min(vbX + vbW, vbX + (mxX + 3) / scanScale);
      const bye = Math.min(vbY + vbH, vbY + (mxY + 3) / scanScale);
      const bwU = bxe - bx, bhU = bye - by;
      if(!(bwU > 0 && bhU > 0)) { el.parentNode.removeChild(el); continue; }

      // PASS 2 — alleen dat gebied scherp renderen, door de viewBox erop te
      // zetten. Het canvas is meteen de uitsnede, dus geen tweede scan nodig.
      solo.setAttribute('viewBox', `${bx} ${by} ${bwU} ${bhU}`);
      solo.setAttribute('width',  String(bwU));
      solo.setAttribute('height', String(bhU));
      solo.setAttribute('preserveAspectRatio', 'none');
      const crop = await _hifiRenderSvgToCanvas(
        new XMLSerializer().serializeToString(solo), bwU * scale, bhU * scale);

      const ctm = elM.parentNode && elM.parentNode.getCTM && elM.parentNode.getCTM();
      if(!ctm) throw new Error('mask-bake: geen CTM beschikbaar');
      const inv = ctm.inverse();

      const image = doc.createElementNS(SVGNS, 'image');
      image.setAttribute('x', String(bx));
      image.setAttribute('y', String(by));
      image.setAttribute('width',  String(bwU));
      image.setAttribute('height', String(bhU));
      image.setAttribute('transform', `matrix(${inv.a} ${inv.b} ${inv.c} ${inv.d} ${inv.e} ${inv.f})`);
      // svg2pdf 2.2.0 leest UITSLUITEND xlink:href — een kaal href negeert het.
      image.setAttributeNS(XLINK, 'xlink:href', crop.toDataURL('image/png'));
      const fill = el.getAttribute('fill') || '#000000';
      image.setAttribute('fill', fill);               // draagt de kleur mee voor "Maak wit"
      image.setAttribute('data-gsb-bakedfill', fill); // kleur die NU in de png zit
      el.parentNode.replaceChild(image, el);
      baked++;
    }

    for(const m of [...svgRoot.querySelectorAll('mask')]) m.parentNode.removeChild(m);
    return baked;
  } finally {
    host.remove();
  }
}

/* Kleurwijzigingen doorvoeren in een gebakken mask-<image>. "Maak wit" en de
   kleurkiezer zetten alleen het fill-attribuut (dat is synchroon werk); de
   pixels zelf kleuren we hier bij, vlak vóór de export. RGB wordt vervangen,
   de alpha blijft — precies wat _monoRasterInPlace op het canvas doet. */
async function _applyBakedImageColors(svgText){
  if(!svgText || svgText.indexOf('data-gsb-bakedfill') === -1) return svgText;
  try {
    const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
    if(doc.querySelector('parsererror')) return svgText;
    const XLINK = 'http://www.w3.org/1999/xlink';
    let changed = false;
    for(const im of [...doc.querySelectorAll('image[data-gsb-bakedfill]')]){
      const want = (im.getAttribute('fill') || '').trim().toLowerCase();
      const have = (im.getAttribute('data-gsb-bakedfill') || '').trim().toLowerCase();
      if(!want || want === have) continue;
      if(!/^#([0-9a-f]{3}|[0-9a-f]{6})$/.test(want)) continue; // geen hex → laten staan
      const rgb = hexToRgb(want);
      if(!rgb || !isFinite(rgb.r) || !isFinite(rgb.g) || !isFinite(rgb.b)) continue;
      const href = im.getAttributeNS(XLINK, 'href') || im.getAttribute('href');
      if(!href || href.indexOf('data:image/') !== 0) continue;
      const el = new Image();
      await new Promise((res, rej)=>{ el.onload = res; el.onerror = rej; el.src = href; });
      const c = document.createElement('canvas');
      c.width = el.naturalWidth; c.height = el.naturalHeight;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(el, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, c.height);
      const p = d.data;
      for(let i = 0; i < p.length; i += 4){
        if(p[i+3] < 5) continue;
        p[i] = rgb.r; p[i+1] = rgb.g; p[i+2] = rgb.b;
      }
      ctx.putImageData(d, 0, 0);
      im.setAttributeNS(XLINK, 'xlink:href', c.toDataURL('image/png'));
      im.setAttribute('data-gsb-bakedfill', want);
      changed = true;
    }
    return changed ? new XMLSerializer().serializeToString(doc.documentElement) : svgText;
  } catch(e){
    console.warn('[GSB] _applyBakedImageColors faalde:', e);
    return svgText;
  }
}

/* Pure pixelvergelijking van twee RGBA-buffers (op wit gecomposeerd).
   Met 1px-buurtolerantie: anti-aliasing- en font-hinting-verschillen
   verschuiven randpixels hooguit één positie — die tellen niet mee.
   Een pixel is pas 'fout' als er in het ANDERE beeld binnen 1px geen
   vergelijkbare pixel bestaat, in beide richtingen (dat vangt zowel
   ontbrekende als toegevoegde content, ook dunne lijnen en tekst). */
function _hifiDiffRatio(pa, pb, w, h){
  const T = HIFI_DIFF_CHANNEL;
  function same(bufA, i, bufB, j){
    return Math.abs(bufA[i]   - bufB[j])   <= T &&
           Math.abs(bufA[i+1] - bufB[j+1]) <= T &&
           Math.abs(bufA[i+2] - bufB[j+2]) <= T;
  }
  let bad = 0;
  for(let y = 0; y < h; y++){
    for(let x = 0; x < w; x++){
      const i = (y * w + x) * 4;
      if(same(pa, i, pb, i)) continue;
      let matchA = false, matchB = false;
      for(let dy = -1; dy <= 1 && !(matchA && matchB); dy++){
        const ny = y + dy; if(ny < 0 || ny >= h) continue;
        for(let dx = -1; dx <= 1; dx++){
          const nx = x + dx; if(nx < 0 || nx >= w) continue;
          const j = (ny * w + nx) * 4;
          if(!matchA && same(pa, i, pb, j)) matchA = true;
          if(!matchB && same(pb, i, pa, j)) matchB = true;
          if(matchA && matchB) break;
        }
      }
      if(!(matchA && matchB)) bad++;
    }
  }
  return bad / (w * h);
}

/* Zelf-controle: raster de SVG in de browser en vergelijk met het
   pdf.js-referentiebeeld (regio in canvas-pixels). Beide op wit
   gecomposeerd, geschaald naar max HIFI_CMP_MAX_PX. */
async function _hifiVerify(svgText, refCanvas, region){
  const cmpScale = Math.min(1, HIFI_CMP_MAX_PX / Math.max(region.w, region.h));
  const cw = Math.max(1, Math.round(region.w * cmpScale));
  const ch = Math.max(1, Math.round(region.h * cmpScale));

  // Render de SVG exact op vergelijkingsresolutie. Zonder dit rastert
  // Chrome het SVG-beeld op z'n intrinsieke grootte (viewBox-punten) en
  // schaalt het daarna bitmap-matig op — wazige randen die de vergelijking
  // onterecht laten falen (gemeten: 0,9% randruis op het Dave-bestand).
  const svgForImg = svgText
    .replace(/(<svg\b[^>]*?\s)width="[^"]*"/, `$1width="${cw}"`)
    .replace(/(<svg\b[^>]*?\s)height="[^"]*"/, `$1height="${ch}"`);
  const img = new Image();
  const url = URL.createObjectURL(new Blob([svgForImg], { type: 'image/svg+xml' }));
  try{
    await new Promise((res, rej)=>{
      img.onload = res;
      img.onerror = ()=>rej(new Error('SVG rendert niet in de browser'));
      img.src = url;
    });
  } finally {
    // revoke pas ná decode-gebruik hieronder is niet nodig; drawImage
    // gebruikt het al gedecodeerde beeld
  }

  const a = document.createElement('canvas'); a.width = cw; a.height = ch;
  const actx = a.getContext('2d');
  actx.fillStyle = '#fff'; actx.fillRect(0, 0, cw, ch);
  actx.drawImage(img, 0, 0, cw, ch);
  URL.revokeObjectURL(url);

  const b = document.createElement('canvas'); b.width = cw; b.height = ch;
  const bctx = b.getContext('2d');
  bctx.fillStyle = '#fff'; bctx.fillRect(0, 0, cw, ch);
  bctx.drawImage(refCanvas, region.x, region.y, region.w, region.h, 0, 0, cw, ch);

  const pa = actx.getImageData(0, 0, cw, ch).data;
  const pb = bctx.getImageData(0, 0, cw, ch).data;
  const ratio = _hifiDiffRatio(pa, pb, cw, ch);
  return { ratio, pass: ratio <= HIFI_DIFF_MAX_RATIO, cmpW: cw, cmpH: ch };
}

/* Hoofdfunctie van de route. Geeft de geverifieerde SVG-string terug,
   of gooit een Error (→ aanroeper valt terug op embedPdf/raster).
   opts: { refCanvas, renderScale, baseX, baseY, ow, oh, pxBbox } —
   refCanvas is de pdf.js-render die ook op het vel komt; baseX/baseY
   de content-crop offset in PDF-punten; pxBbox de alpha-bbox in
   canvas-pixels (zelfde meting als pdfCropBox). */
async function pdfToHiFiSvg(arrayBuffer, opts){
  if(!window.pdfjsLib || !pdfjsLib.SVGGraphics)
    throw new Error('SVGGraphics niet beschikbaar in deze pdf.js');

  const t0 = performance.now();
  // fontExtraProperties: nodig om bij de herbouwde fontdata te kunnen
  // voor de tekst→contouren-omzetting
  // isOffscreenCanvasSupported:false is KRITIEK. Staat het aan, dan zet pdf.js
  // beelden klaar als ImageBitmap en kan SVGGraphics een stencil-mask niet
  // tekenen — het laat de operator dan stilzwijgend vallen (v2.56.8-bug).
  // Uit betekent ImageData, en dan levert SVGGraphics wél <mask>+<image>.
  const pdf = await pdfjsLib.getDocument({
    data: arrayBuffer, fontExtraProperties: true, isOffscreenCanvasSupported: false, isEvalSupported: false
  }).promise;
  const page = await pdf.getPage(1);
  const viewport = page.getViewport({ scale: 1 });
  const opList = await page.getOperatorList();

  // Verborgen Illustrator-lagen (optional content, v2.56.0) wegfilteren
  // vóórdat SVGGraphics tekent. SVGGraphics kent geen lagen en tekent
  // anders álles — de pixelverificatie zou dat afvangen (raster-fallback),
  // maar filteren op dezelfde zichtbaarheid als de pdf.js-referentie maakt
  // deze bestanden gewoon vector-geschikt.
  try{
    const ocCfg = await pdf.getOptionalContentConfig();
    const _OPS = pdfjsLib.OPS;
    const fnA = [], argA = [];
    let hid = 0, dropped = 0;
    for(let i = 0; i < opList.fnArray.length; i++){
      const fn = opList.fnArray[i], args = opList.argsArray[i];
      if(fn === _OPS.beginMarkedContentProps){
        if(hid > 0){ hid++; dropped++; continue; }
        let vis = true;
        try{ if(args && args[0] === 'OC' && args[1]) vis = ocCfg.isVisible(args[1]); }catch(_){ }
        if(vis === false){ hid = 1; dropped++; continue; }
      } else if(fn === _OPS.beginMarkedContent){
        if(hid > 0){ hid++; dropped++; continue; }
      } else if(fn === _OPS.endMarkedContent){
        if(hid > 0){ hid--; dropped++; continue; }
      } else if(hid > 0){ dropped++; continue; }
      fnA.push(fn); argA.push(args);
    }
    if(dropped){
      opList.fnArray = fnA; opList.argsArray = argA;
      console.log(`[GSB HiFi] ${dropped} operator(en) uit verborgen lagen gefilterd`);
    }
  }catch(_){ }

  // forceDataSchema=true → afbeeldingen als data-URI i.p.v. blob-URL,
  // anders is de SVG na een pagina-refresh of projectopslag waardeloos
  const gfx = new pdfjsLib.SVGGraphics(page.commonObjs, page.objs, /*forceDataSchema*/ true);
  gfx.embedFonts = false; // fonts worden hieronder naar contouren omgezet
  const svgEl = await gfx.getSVG(opList, viewport);

  // Tekst → contouren (gooit bij elke onzekerheid)
  const glyphs = _hifiOutlineText(svgEl, page.commonObjs);

  // Stencil-masks platbakken tot <image> (v2.56.9). Moet vóór de
  // pixelverificatie, zodat die het resultaat controleert dat straks
  // daadwerkelijk geëxporteerd wordt.
  if(!svgEl.getAttribute('viewBox'))
    svgEl.setAttribute('viewBox', `0 0 ${viewport.width} ${viewport.height}`);
  const tBake = performance.now();
  const bakedMasks = await _hifiBakeMasks(svgEl);
  if(bakedMasks) console.log(`[GSB HiFi] ${bakedMasks} stencil-mask(s) platgebakken tot <image> in ${(performance.now()-tBake).toFixed(0)}ms`);

  // viewBox: zelfde uitsnede als de getoonde raster. Dit MOET dezelfde
  // beslisregel gebruiken als autoCropRaster, anders wijkt de vector-export
  // af van de preview. pxBbox is op hetzelfde canvas en dezelfde schaal
  // gemeten, dus dezelfde pxPerMm geldt.
  const { baseX, baseY, ow, oh, renderScale, pxBbox } = opts;
  let rx = 0, ry = 0, rw = ow, rh = oh;
  if(pxBbox && pxBbox.mxX >= pxBbox.mnX){
    const cropW = pxBbox.mxX - pxBbox.mnX + 1;
    const cropH = pxBbox.mxY - pxBbox.mnY + 1;
    const pxPerMm = renderScale * 72 / 25.4;
    const skip = autocropBorderNegligible(pxBbox.mnX, pxBbox.mnY, pxBbox.mxX, pxBbox.mxY, ow, oh, pxPerMm);
    if(!skip && cropW > 0 && cropH > 0){ rx = pxBbox.mnX; ry = pxBbox.mnY; rw = cropW; rh = cropH; }
  }
  const vbX = baseX + rx / renderScale, vbY = baseY + ry / renderScale;
  const vbW = rw / renderScale,        vbH = rh / renderScale;
  svgEl.setAttribute('viewBox', `${vbX} ${vbY} ${vbW} ${vbH}`);
  svgEl.setAttribute('width', String(vbW));
  svgEl.setAttribute('height', String(vbH));

  // Serialiseren + svg:-prefix normaliseren (SVGGraphics maakt
  // 'svg:path' e.d.; svg2pdf en <img>-rendering willen default-namespace)
  let svgText = new XMLSerializer().serializeToString(svgEl);
  svgText = svgText
    .replace(/<(\/?)svg:/g, '<$1')
    .replace(/\s+xmlns:svg="[^"]*"/g, '')
    // lege presentatie-attributen (SVGGraphics laat ze soms leeg achter)
    .replace(/\s+(stroke-dasharray|stroke-linecap|stroke-linejoin)=""/g, '')
    // KRITIEK: miter limit < 1 is ongeldig in PDF (ISO 32000). SVGGraphics
    // schrijft stroke-miterlimit="0" wanneer de bron-PDF er geen zet, en
    // svg2pdf neemt dat over als "0. M" in de content stream. Ghostscript
    // en pdf.js negeren dat stilzwijgend, maar Acrobat breekt de hele
    // pagina af ("fout op de pagina" → lege drukproef/gangsheet).
    // PDF-default is 10 — gebruik die bij elke ongeldige waarde.
    .replace(/stroke-miterlimit="([^"]*)"/g, (m, v) => {
      const f = parseFloat(v);
      return (isFinite(f) && f >= 1) ? m : 'stroke-miterlimit="10"';
    });
  if(!/xmlns="http:\/\/www\.w3\.org\/2000\/svg"/.test(svgText))
    svgText = svgText.replace(/<svg\b/, '<svg xmlns="http://www.w3.org/2000/svg"');
  if(svgText.indexOf('xlink:href') !== -1 && !/xmlns:xlink=/.test(svgText))
    svgText = svgText.replace(/<svg\b/, '<svg xmlns:xlink="http://www.w3.org/1999/xlink"');

  // Compatibiliteits-wachters: alles wat svg2pdf niet kan → fallback
  if(svgText.length > HIFI_MAX_SVG_BYTES)
    throw new Error(`SVG te groot (${(svgText.length/1048576).toFixed(1)}MB)`);
  if(/<(mask|pattern|foreignObject|text|tspan|style)[\s>]/.test(svgText))
    throw new Error('bevat elementen die svg2pdf niet ondersteunt (mask/pattern/tekst)');
  // <image>: svg2pdf 2.2.0 neemt een afbeelding alleen mee als die via
  // xlink:href staat en een data-URI is (een kaal href negeert het, en een
  // externe verwijzing overleeft de export sowieso niet). Alles wat daar
  // niet aan voldoet gaat terug naar de bestaande verliesvrije route.
  for(const m of svgText.matchAll(/<image\b[^>]*>/g)){
    if(!/xlink:href="data:image\//.test(m[0]))
      throw new Error('afbeelding zonder bruikbare xlink:href data-URI → embedPdf-route blijft beter');
  }
  if(svgText.indexOf('fill="null"') !== -1 || svgText.indexOf('fill="hotpink"') !== -1)
    throw new Error('mesh-gradient of niet-ondersteund patroon');

  // Zelf-controle tegen het referentiebeeld
  const check = await _hifiVerify(svgText, opts.refCanvas, { x: rx, y: ry, w: rw, h: rh });
  console.log(`[GSB HiFi] verificatie: ${(check.ratio*100).toFixed(3)}% pixelverschil op ${check.cmpW}×${check.cmpH} (drempel ${(HIFI_DIFF_MAX_RATIO*100).toFixed(1)}%), ${glyphs} glyphs omgezet, ${(performance.now()-t0).toFixed(0)}ms`);
  if(!check.pass)
    throw new Error(`pixelverificatie gefaald (${(check.ratio*100).toFixed(2)}% verschil)`);

  try{ pdf.destroy(); }catch(_){ }
  return svgText;
}

// Load a PDF/AI file — simple rules:
//   1. Convert to SVG via pdfToSvg
//   2. Detect gradients
//   3. NO gradients → load as editable SVG group (recolor enabled)
//   4. HAS gradients → render via pdf.js canvas (display only, recolor disabled)
//   5. Always store original buffer for lossless PDF export via embedPdf
async function loadPdfAsImage(arrayBuffer, name){
  if(!window.pdfjsLib){
    toast(t('toastPdfjsMissing'), 'error');
    throw new Error('pdf.js not loaded');
  }

  // Clone buffers BEFORE any pdf.js call — getDocument detaches the ArrayBuffer
  const bufferForExport = arrayBuffer.slice(0);
  const bufferForSvg = arrayBuffer.slice(0);
  const bufferForRaster = arrayBuffer.slice(0);
  const bufferForHiFi = arrayBuffer.slice(0); // hi-fi vector-route (SVGGraphics)

  showLogoLoading(name ? `"${name}" laden…` : 'Logo laden…');

  // --- Step 1: Convert to SVG and detect gradients/images ---
  let svgText = null, pdfHasGradients = false, pdfHasImages = false, pdfHasText = false, svgPathCount = 0, pdfTooManyPaths = false;
  let pdfPageW = 0, pdfPageH = 0;
  try {
    const t0 = performance.now();
    const result = await pdfToSvg(bufferForSvg);
    svgText = result.svgText;
    svgPathCount = result.pathCount;
    pdfHasGradients = result.hasGradients;
    pdfHasImages = result.hasImages;
    pdfHasText = result.hasText;
    pdfTooManyPaths = result.tooManyPaths;
    pdfPageW = result.pageW;
    pdfPageH = result.pageH;
    console.log(`[GSB] pdfToSvg "${name}": ${svgPathCount} paths, gradients=${pdfHasGradients}, images=${pdfHasImages}, tooMany=${pdfTooManyPaths}, page=${pdfPageW}×${pdfPageH}, ${(performance.now()-t0).toFixed(0)}ms`);
  } catch(err){
    console.warn(`[GSB] pdfToSvg failed for "${name}":`, err);
  }

  // --- PATH A: No gradients, no images, not too many paths, valid SVG → editable SVG group ---
  // PDF's met LIVE TEKST (embedded fonts, niet omgezet naar contouren) kunnen
  // niet betrouwbaar naar SVG-paden — pdf.js rendert de fonts wél perfect,
  // en de export embed de originele PDF (Track 2) of rastert op 300 DPI.
  if(svgPathCount > 0 && !pdfHasGradients && !pdfHasImages && !pdfHasText && !pdfTooManyPaths){
    console.log(`[GSB] "${name}": no gradients, loading as editable SVG`);
    hideLogoLoading();
    loadSvg(svgText, name);
    // Store export buffer + original page dims after loadSvg places the object
    const _pdfPW = pdfPageW, _pdfPH = pdfPageH;
    setTimeout(()=>{
      const objs = canvas.getObjects();
      for(let i = objs.length - 1; i >= 0; i--){
        if(objs[i]._name === name && objs[i]._originalId){
          pdfSourceBuffers.set(objs[i]._originalId, bufferForExport);
          objs[i]._pdfPageW = _pdfPW;
          objs[i]._pdfPageH = _pdfPH;
          // Lagen-detectie ook voor PATH A: mocht dit object ooit op de
          // embedPdf-route belanden (svgSource kwijt), dan is raster daar
          // het veilige pad — embedPdf zou verborgen lagen tonen.
          try{
            if(new TextDecoder('latin1').decode(bufferForExport).indexOf('/OCProperties') !== -1)
              objs[i]._pdfHasLayers = true;
          }catch(_){ }
          console.log(`[GSB] Stored PDF buffer for "${name}" (oid=${objs[i]._originalId}, page=${_pdfPW}×${_pdfPH})`);
          break;
        }
      }
    }, 500);
    return;
  }

  // --- PATH B: Has gradients OR conversion failed → pdf.js canvas render (display only) ---
  const reason = pdfTooManyPaths ? `too many paths (${svgPathCount}≥${PDF_MAX_SVG_PATHS})` : pdfHasImages ? 'embedded images detected' : pdfHasText ? 'live text (fonts) detected' : pdfHasGradients ? 'gradients detected' : 'conversion failed';
  console.log(`[GSB] "${name}": ${reason}, loading as display-only raster`);
  try {
    const pdf = await pdfjsLib.getDocument({ data: bufferForRaster, isEvalSupported: false }).promise;
    const page = await pdf.getPage(1);
    // 300 DPI render, maar cap de afmetingen — grote artboards (A0 e.d.)
    // zouden anders honderden MB's aan imageData kosten (dual render ×2)
    const baseViewport = page.getViewport({ scale: 1 });
    const MAX_RENDER_PX = 5000;
    let scale = 300 / 72;
    const maxDim = Math.max(baseViewport.width, baseViewport.height);

    // ── Content-aware scaling for large artboards ──
    // AI files often have huge artboards (A0, 55×100cm) with a small logo.
    // The old approach capped at 5000px for the FULL page, wasting most pixels
    // on empty space — a 5cm logo on a 100cm artboard got only ~250px.
    // Fix: scan at low res to find content bounds, then render only that area
    // at high res using viewport offsets.
    let useContentCrop = false;
    let cropOffsetX = 0, cropOffsetY = 0;
    let contentMmW = 0, contentMmH = 0;
    let contentW_pts = 0, contentH_pts = 0;

    if(maxDim * scale > MAX_RENDER_PX){
      try {
        const MAX_SCAN_PX = 2000;
        const scanScale = Math.min(1, MAX_SCAN_PX / maxDim);
        const scanVP = page.getViewport({ scale: scanScale });
        const scanW = Math.round(scanVP.width), scanH = Math.round(scanVP.height);
        const scanCnv = document.createElement('canvas');
        scanCnv.width = scanW; scanCnv.height = scanH;
        const scanCtx = scanCnv.getContext('2d');
        await page.render({ canvasContext: scanCtx, viewport: scanVP, background: 'rgb(255,255,255)' }).promise;
        const scanPx = scanCtx.getImageData(0, 0, scanW, scanH).data;

        // Find bounding box of non-white pixels (= actual content)
        let sMinX = scanW, sMinY = scanH, sMaxX = 0, sMaxY = 0;
        for(let y = 0; y < scanH; y++){
          for(let x = 0; x < scanW; x++){
            const idx = (y * scanW + x) * 4;
            if(scanPx[idx] < 250 || scanPx[idx+1] < 250 || scanPx[idx+2] < 250){
              if(x < sMinX) sMinX = x;
              if(x > sMaxX) sMaxX = x;
              if(y < sMinY) sMinY = y;
              if(y > sMaxY) sMaxY = y;
            }
          }
        }

        if(sMaxX > sMinX && sMaxY > sMinY){
          // Add 5% margin (min 5 scan-pixels)
          const mX = Math.max(5, Math.round((sMaxX - sMinX) * 0.05));
          const mY = Math.max(5, Math.round((sMaxY - sMinY) * 0.05));
          sMinX = Math.max(0, sMinX - mX);
          sMinY = Math.max(0, sMinY - mY);
          sMaxX = Math.min(scanW - 1, sMaxX + mX);
          sMaxY = Math.min(scanH - 1, sMaxY + mY);

          const cFrac = Math.max((sMaxX - sMinX + 1) / scanW, (sMaxY - sMinY + 1) / scanH);
          if(cFrac < 0.8){
            // Content uses <80% of page — content-aware render
            contentW_pts = (sMaxX - sMinX + 1) / scanScale;
            contentH_pts = (sMaxY - sMinY + 1) / scanScale;
            const contentMaxPts = Math.max(contentW_pts, contentH_pts);

            scale = 300 / 72;
            if(contentMaxPts * scale > MAX_RENDER_PX) scale = MAX_RENDER_PX / contentMaxPts;

            cropOffsetX = sMinX / scanScale;
            cropOffsetY = sMinY / scanScale;
            contentMmW = contentW_pts / 72 * 25.4;
            contentMmH = contentH_pts / 72 * 25.4;
            useContentCrop = true;

            console.log(`[GSB] Content-aware scan "${name}": page=${baseViewport.width.toFixed(0)}×${baseViewport.height.toFixed(0)}pt, content=${contentW_pts.toFixed(0)}×${contentH_pts.toFixed(0)}pt (${(cFrac*100).toFixed(0)}%), scale=${scale.toFixed(2)}, output≈${Math.round(contentW_pts*scale)}×${Math.round(contentH_pts*scale)}px`);
          }
        }
      } catch(scanErr){
        console.warn(`[GSB] Content scan failed for "${name}", using full-page render:`, scanErr);
      }
    }

    if(!useContentCrop){
      if(maxDim * scale > MAX_RENDER_PX) scale = MAX_RENDER_PX / maxDim;
    }

    // Determine viewport and canvas dimensions
    let viewport, ow, oh;
    if(useContentCrop){
      viewport = page.getViewport({
        scale: scale,
        offsetX: -cropOffsetX * scale,
        offsetY: -cropOffsetY * scale
      });
      ow = Math.round(contentW_pts * scale);
      oh = Math.round(contentH_pts * scale);
    } else {
      viewport = page.getViewport({ scale });
      ow = Math.round(viewport.width);
      oh = Math.round(viewport.height);
    }

    // Physical dimensions reference for placeImage (mm)
    const _refMmW = useContentCrop ? contentMmW : (pdfPageW / 72 * 25.4);
    const _refMmH = useContentCrop ? contentMmH : (pdfPageH / 72 * 25.4);

    // Dual-render to isolate page background from design
    const off1 = document.createElement('canvas');
    off1.width = ow; off1.height = oh;
    const ctx1 = off1.getContext('2d');
    await page.render({ canvasContext: ctx1, viewport, background: 'rgb(255,255,255)' }).promise;

    // Kopie van de KALE witte render voor de hi-fi verificatie. De
    // achtergrondverwijdering hieronder erodeert de anti-aliasing-rand
    // van elke vorm (randpixels verschillen tussen de wit- en magenta-
    // render en worden transparant gemaakt), waardoor de referentie ~1px
    // dunner is dan de SVG en de pixelcheck onterecht faalt.
    // In de browser gemeten op het Dave-bestand: 0,94% (gefaald) tegen de
    // geërodeerde render vs 0,001% (pixelperfect) tegen deze kale render.
    const hifiRefCanvas = document.createElement('canvas');
    hifiRefCanvas.width = ow; hifiRefCanvas.height = oh;
    hifiRefCanvas.getContext('2d').drawImage(off1, 0, 0);

    const off2 = document.createElement('canvas');
    off2.width = ow; off2.height = oh;
    const ctx2 = off2.getContext('2d');
    await page.render({ canvasContext: ctx2, viewport, background: 'rgb(255,0,255)' }).promise;

    const d1 = ctx1.getImageData(0, 0, ow, oh);
    const d2 = ctx2.getImageData(0, 0, ow, oh);
    const px1 = d1.data, px2 = d2.data;
    let bgPixels = 0;
    for(let i = 0; i < px1.length; i += 4){
      const dr = Math.abs(px1[i] - px2[i]);
      const dg = Math.abs(px1[i+1] - px2[i+1]);
      const db = Math.abs(px1[i+2] - px2[i+2]);
      if(dr + dg + db > 10){ px1[i+3] = 0; bgPixels++; }
    }
    ctx1.putImageData(d1, 0, 0);

    if(bgPixels === 0){
      const imgData = ctx1.getImageData(0, 0, ow, oh);
      const px = imgData.data;
      const BG_THRESH = 250;
      const corners = [0, (ow-1)*4, ((oh-1)*ow)*4, ((oh-1)*ow+ow-1)*4];
      const allWhite = corners.every(i => px[i]>=BG_THRESH && px[i+1]>=BG_THRESH && px[i+2]>=BG_THRESH);
      if(allWhite){
        for(let x=0;x<ow;x++) for(let y=0;y<oh;y++){ const i=(y*ow+x)*4; if(px[i]>=BG_THRESH&&px[i+1]>=BG_THRESH&&px[i+2]>=BG_THRESH) px[i+3]=0; else break; }
        for(let x=0;x<ow;x++) for(let y=oh-1;y>=0;y--){ const i=(y*ow+x)*4; if(px[i]>=BG_THRESH&&px[i+1]>=BG_THRESH&&px[i+2]>=BG_THRESH) px[i+3]=0; else break; }
        for(let y=0;y<oh;y++) for(let x=0;x<ow;x++){ const i=(y*ow+x)*4; if(px[i]>=BG_THRESH&&px[i+1]>=BG_THRESH&&px[i+2]>=BG_THRESH) px[i+3]=0; else break; }
        for(let y=0;y<oh;y++) for(let x=ow-1;x>=0;x--){ const i=(y*ow+x)*4; if(px[i]>=BG_THRESH&&px[i+1]>=BG_THRESH&&px[i+2]>=BG_THRESH) px[i+3]=0; else break; }
        ctx1.putImageData(imgData, 0, 0);
      }
    }

    // Content-bbox in PDF-punten bewaren: de export kan dan de ORIGINELE
    // vector-PDF bijgesneden embedden i.p.v. te rasteren (artboard >> content)
    let pdfCropBox = null;
    let pxBbox = null; // zelfde bbox in canvas-pixels, voor de hi-fi route
    try{
      const bd = ctx1.getImageData(0, 0, ow, oh).data;
      let mnX = ow, mnY = oh, mxX = -1, mxY = -1;
      for(let y = 0; y < oh; y++) for(let x = 0; x < ow; x++){
        if(bd[(y*ow+x)*4+3] > 10){ if(x<mnX)mnX=x; if(x>mxX)mxX=x; if(y<mnY)mnY=y; if(y>mxY)mxY=y; }
      }
      if(mxX >= mnX){
        // Canvas-pixels → PDF-punten. Bij content-aware render ligt de
        // canvas-oorsprong niet op de pagina-oorsprong maar op de
        // scan-offset; die moet erbij, anders staat de cropbox scheef en
        // exporteert Track 2 het verkeerde stuk van het artboard.
        const oX = useContentCrop ? cropOffsetX : 0;
        const oY = useContentCrop ? cropOffsetY : 0;
        pdfCropBox = {
          left: oX + mnX / scale, right: oX + (mxX + 1) / scale,
          bottom: pdfPageH - oY - (mxY + 1) / scale, top: pdfPageH - oY - mnY / scale,
        };
        pxBbox = { mnX, mnY, mxX, mxY };
      }
    }catch(_){ }

    // ── HI-FI VECTOR-ROUTE ── probeer een geverifieerde SVG te maken;
    // bij succes exporteert dit bestand straks als echte vector (Track 1)
    // in plaats van embedPdf/raster. Elke fout = stille fallback.
    let hiFiSvg = null;
    try{
      showLogoLoading(name ? `"${name}": vector-route testen…` : 'Vector-route testen…');
      hiFiSvg = await pdfToHiFiSvg(bufferForHiFi, {
        refCanvas: hifiRefCanvas, renderScale: scale,
        baseX: useContentCrop ? cropOffsetX : 0,
        baseY: useContentCrop ? cropOffsetY : 0,
        ow, oh, pxBbox
      });
      console.log(`%c[GSB] "${name}": hi-fi vector-route GESLAAGD (${(hiFiSvg.length/1024).toFixed(0)}kB SVG) → export als vector`, 'color:green;font-weight:bold');
    }catch(hifiErr){
      hiFiSvg = null;
      console.log(`[GSB] "${name}": hi-fi vector-route niet mogelijk (${hifiErr && hifiErr.message}) → bestaande route (embedPdf/raster)`);
    }

    const dataUrl = off1.toDataURL('image/png');
    fabric.Image.fromURL(dataUrl, img=>{
      img._vectorOrigin = 'pdf';
      img._hasGradients = true;
      autoCropRaster(img, (cropped, cw, ch)=>{
        cropped._vectorOrigin = 'pdf';
        cropped._hasGradients = true;
        // Physical size: use content-aware reference dims when available,
        // otherwise fall back to full page dims. AutoCrop fraction (cw/ow)
        // accounts for any remaining transparent border removal.
        let targetMmW = _refMmW * (cw / ow);
        let targetMmH = _refMmH * (ch / oh);
        [targetMmW, targetMmH] = fitImportToSheet(name, targetMmW, targetMmH);
        if(pdfCropBox) cropped._pdfCropBox = pdfCropBox;
        // Illustrator-lagen (/OCProperties): bij embedPdf raakt de document-
        // brede lagen-administratie kwijt en verbergen viewers die content.
        // Zulke bestanden gaan gegarandeerd correct via 300 DPI raster —
        // tenzij de hi-fi vector-route hieronder slaagt (SVG bevat de
        // laag-content zelf, dus geen lagen-administratie meer nodig).
        try{
          if(new TextDecoder('latin1').decode(bufferForExport).indexOf('/OCProperties') !== -1){
            cropped._pdfHasLayers = true;
            if(!hiFiSvg) console.log(`[GSB] "${name}": PDF met lagen (OCG) → export via raster`);
          }
        }catch(_){ }
        // Hi-fi vector-route geslaagd → _svgSource zet dit object op
        // Track 1 (svg2pdf, echte vector) bij de export. Weergave blijft
        // de pixel-perfecte pdf.js-render hierboven.
        if(hiFiSvg){
          cropped._svgSource = hiFiSvg;
          cropped._hiFiVector = true;
        }
        placeImage(cropped, name, targetMmW, targetMmH, cw, ch);
        pdfSourceBuffers.set(cropped._originalId, bufferForExport);
        cropped._pdfPageW = pdfPageW;
        cropped._pdfPageH = pdfPageH;
        hideLogoLoading();
        console.log(`[GSB] PDF/AI "${name}" loaded${useContentCrop?' (content-aware)':''}: ${ow}×${oh}px, ${targetMmW.toFixed(1)}×${targetMmH.toFixed(1)}mm (crop ${(cw/ow*100).toFixed(1)}%×${(ch/oh*100).toFixed(1)}%)`);
      }, { pxPerMm: scale * 72 / 25.4 });
    }, { crossOrigin:'anonymous' });
    /* gradient toast removed — color editor shows inline hint instead */
  } catch(err2){
    hideLogoLoading();
    console.error('PDF/AI load failed:', err2);
    toast(`⚠️ "${name}": kon bestand niet openen.`, 'error', 6000);
  }
}

/* Parse physical dimensions from SVG width/height attributes.
   Returns {mmW, mmH} or null if no physical units found. */
function parseSvgDocSize(svgText){
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, 'image/svg+xml');
  const svg = doc.querySelector('svg');
  if(!svg) return null;
  const wAttr = svg.getAttribute('width');
  const hAttr = svg.getAttribute('height');
  if(!wAttr || !hAttr) return null;
  function toMm(val){
    if(!val) return null;
    val = val.trim();
    const num = parseFloat(val);
    if(isNaN(num) || num <= 0) return null;
    if(val.endsWith('mm')) return num;
    if(val.endsWith('cm')) return num * 10;
    if(val.endsWith('in')) return num * 25.4;
    if(val.endsWith('pt')) return num * 25.4 / 72;
    if(val.endsWith('pc')) return num * 25.4 / 6;
    // px or unitless — check if viewBox gives a clue, otherwise no physical size
    return null;
  }
  const mmW = toMm(wAttr);
  const mmH = toMm(hAttr);
  if(mmW && mmH) return { mmW, mmH };
  return null;
}

/* ── SVG-kleuren normaliseren (v2.57.0) ──────────────────────────────
   svg2pdf 2.2.0 kan `rgb(11.7%, 12.1%, 14.1%)` niet lezen en laat het
   element dan VOLLEDIG vallen — zonder fout, zonder spoor. Cairo (en dus
   Inkscape en veel converters) schrijft kleuren standaard zo, dus een
   logo uit die hoek verdween compleet uit de drukproef en de print-PDF.
   Dat het na "Maak wit"/"Maak zwart" wél goed ging was toeval:
   _makeMonoSvgSource schrijft de kleuren als hex terug.

   Percentages worden hier één keer omgezet naar hex, meteen bij het laden.
   Alles stroomafwaarts profiteert mee: de kleurherkenning in het
   kleurenpaneel (_extractColorsFromSvgSource kent alleen hex en rgb 0-255)
   zag deze kleuren namelijk óók niet staan. */
/* ── Impliciete vulkleur expliciet maken (v2.57.1) ─────────────────────
   Een SVG-vorm zonder fill wordt zwart getekend — dat is de SVG-standaard,
   niet iets wat in het bestand staat. Exports uit o.a. Affinity/Serif laten
   die fill vaak helemaal weg (logo-black.svg bevat nul fill-attributen).

   Alle herkleurfuncties (_makeMonoSvgSource, recolorSvgSourceString,
   _updateSvgSourceAllColor in de logo-editor) vervangen alleen fill-waarden
   die er al stáán. Zonder fill viel er niets te vervangen:
     - fabric kende de paden wél als rgb(0,0,0) → canvas werd wit;
     - _svgSource bleef ongewijzigd → editor-preview én export bleven zwart.

   Oplossing: de standaardwaarde één keer uitschrijven op het <svg>-root.
   Vormen zonder eigen fill erven die, dus het beeld verandert niet, maar
   elke herkleuring heeft nu een attribuut om aan te passen. Vormen met een
   eigen fill, een class-regel of fill="none" blijven gewoon winnen. */
function _ensureExplicitRootFill(svgText){
  if(!svgText || typeof svgText !== 'string') return svgText;
  const m = /<svg\b[^>]*>/i.exec(svgText);
  if(!m) return svgText;
  const tag = m[0];
  if(/\sfill\s*=/i.test(tag)) return svgText;                 // al expliciet
  const st = /\sstyle\s*=\s*("([^"]*)"|'([^']*)')/i.exec(tag);
  if(st && /(^|;)\s*fill\s*:/i.test(st[2] != null ? st[2] : st[3])) return svgText;
  const newTag = tag.replace(/^<svg\b/i, '<svg fill="#000000"');
  return svgText.slice(0, m.index) + newTag + svgText.slice(m.index + tag.length);
}
window._gsbEnsureRootFill = _ensureExplicitRootFill;

function _normalizeSvgColors(svgText){
  if(!svgText || svgText.indexOf('%') === -1) return svgText;
  return svgText.replace(
    /rgb\(\s*([\d.]+)%\s*,\s*([\d.]+)%\s*,\s*([\d.]+)%\s*\)/gi,
    (m, r, g, b) => {
      const v = x => Math.max(0, Math.min(255, Math.round(parseFloat(x) * 255 / 100)));
      const f = n => n.toString(16).padStart(2, '0');
      return '#' + f(v(r)) + f(v(g)) + f(v(b));
    });
}

/* Constructies die svg2pdf stilzwijgend laat vallen — de hele tekening komt
   dan leeg uit de export. Gemeten met svg2pdf 2.2.0; alles wat hier niet in
   staat (<style>+class, <use>, <symbol>, clipPath, mask, inline style,
   group opacity) is getest en werkt wél. Bij een treffer gaat het logo naar
   de rasterroute: liever 300 DPI dan een gat op het vel. */
function _svgExportRisk(svgText){
  if(!svgText) return null;
  if(/<switch[\s>]/i.test(svgText))        return '<switch> — svg2pdf negeert de hele inhoud';
  if(/var\(\s*--/.test(svgText))           return 'CSS-variabelen in kleuren — svg2pdf lost ze niet op';
  if(/rgb\(\s*[\d.]+%/i.test(svgText))    return 'kleuren in procent-notatie — svg2pdf laat die elementen vallen';
  return null;
}

/* Gestapelde clips uit elkaar halen (v2.66.7).
   Een <clipPath> mag zelf een clip-path hebben: de uitsnede is dan de
   doorsnede van beide. pdf.js (SVGGraphics) schrijft dat zo zodra een PDF
   meerdere clips achter elkaar zet. Cairo/Inkscape doet dat bij elk
   kleurverloop: kader → vorm van het logo → vlak van het verloop.
   svg2pdf 2.2.0 volgt die verwijzing niet en past alleen de laatste clip
   toe. De vorm van het logo viel dan weg en het verloop kwam als kaal
   gedraaid vlak in de drukproef en de print-ready PDF.

   Oplossing: elk element dat zo'n ketting gebruikt in geneste groepen
   zetten, één groep per schakel. Dat kan svg2pdf wél, en het is hetzelfde
   beeld. Een transform op het element verhuist naar de buitenste groep,
   want alle clips in de ketting gelden in het assenstelsel van het element. */
function _svgUnchainClipPaths(svgEl){
  const SVGNS = 'http://www.w3.org/2000/svg';
  const doc = svgEl.ownerDocument;
  const refOf = el => {
    const v = el.getAttribute('clip-path') || (el.style && el.style.clipPath) || '';
    const m = /url\(\s*["']?#([^"')\s]+)["']?\s*\)/.exec(v);
    return m ? m[1] : null;
  };
  const clips = new Map();
  for(const cp of svgEl.querySelectorAll('clipPath')){
    const id = cp.getAttribute('id');
    if(id) clips.set(id, cp);
  }
  const parentOf = new Map();
  for(const [id, cp] of clips){
    const r = refOf(cp);
    if(r && r !== id && clips.has(r)) parentOf.set(id, r);
  }
  if(!parentOf.size) return 0;

  let n = 0;
  for(const el of Array.from(svgEl.querySelectorAll('[clip-path], [style*="clip-path"]'))){
    if(el.localName === 'clipPath' || !el.parentNode || el === svgEl) continue;
    const id = refOf(el);
    if(!id || !parentOf.has(id)) continue;
    let outer = el;
    const seen = new Set([id]);
    for(let p = parentOf.get(id); p && !seen.has(p); p = parentOf.get(p)){
      seen.add(p);
      const g = doc.createElementNS(SVGNS, 'g');
      g.setAttribute('clip-path', `url(#${p})`);
      outer.parentNode.replaceChild(g, outer);
      g.appendChild(outer);
      outer = g;
    }
    const tf = el.getAttribute('transform');
    if(tf && outer !== el){ el.removeAttribute('transform'); outer.setAttribute('transform', tf); }
    n++;
  }
  for(const id of parentOf.keys()){
    const cp = clips.get(id);
    cp.removeAttribute('clip-path');
    if(cp.style && cp.style.clipPath) cp.style.clipPath = '';
  }
  return n;
}

function loadSvg(svgText, name, extra, presetSpot){
  // Kleurnotaties die svg2pdf niet aankan meteen platslaan (v2.57.0),
  // zodat _svgSource, de kleurherkenning en de export dezelfde waarden zien.
  svgText = _normalizeSvgColors(svgText);
  // Impliciete zwarte vulkleur uitschrijven, anders valt er bij "Maak wit"
  // niets te herkleuren in _svgSource (v2.57.1).
  svgText = _ensureExplicitRootFill(svgText);
  // Detect embedded raster images inside the SVG.
  const embeddedRaster = detectEmbeddedRaster(svgText);

  // Auto-crop the SVG by adjusting the viewBox (removes transparent padding)
  // This happens BEFORE Fabric loads the SVG, so no clipPath artifacts.
  const _loadCropped = (croppedSvgText)=>{
    // Parse physical document size from the (possibly cropped) SVG
    const docSize = parseSvgDocSize(croppedSvgText);

    fabric.loadSVGFromString(croppedSvgText, (objects, options)=>{
      let group = fabric.util.groupSVGElements(objects, options);
      // groupSVGElements geeft bij een SVG met ÉÉN element dat element los
      // terug (type 'path' i.p.v. 'group'). Alle bewerk-features (Logo
      // bewerken-knop, kleuren, recolor) checken op type 'group'/'image',
      // waardoor single-path logo's onbewerkbaar leken. Wikkel ze daarom
      // altijd in een echte groep.
      if(group.type !== 'group'){
        group = new fabric.Group([group]);
      }
      // Disable object caching for vector quality at any zoom level
      group.objectCaching = false;
      if(group._objects) group._objects.forEach(child => { child.objectCaching = false; });
      const naturalW = group.width || options.width || 200;
      const naturalH = group.height || options.height || 200;
      // Set SVG properties
      group._svgSource = croppedSvgText;
      if(embeddedRaster){
        group._embeddedRasterW = embeddedRaster.w;
        group._embeddedRasterH = embeddedRaster.h;
      }

      let targetMmW, targetMmH;
      if(docSize){
        targetMmW = docSize.mmW;
        targetMmH = docSize.mmH;
        [targetMmW, targetMmH] = fitImportToSheet(name, targetMmW, targetMmH);
      } else {
        // No physical size — use 25% of sheet width as default
        targetMmW = state.sheet.w * 0.25;
        targetMmH = targetMmW * (naturalH / naturalW);
      }
      if(extra) group._textParams = extra;
      placeImage(group, name, targetMmW, targetMmH, naturalW, naturalH, presetSpot);
      hideLogoLoading();
      if(embeddedRaster){
        toast(`⚠️ "${name}": ${t('embeddedRasterWarn')}`, 'warn', 8000);
      }
    });
  };
  // Tekst-SVG's (uit de teksteditor) hebben al exacte marges — direct laden.
  if(svgText.indexOf('data-gsb-font') !== -1){ _loadCropped(svgText); }
  else { autoCropSvg(svgText, _loadCropped); }
}

// Parse SVG text for <image> tags with raster data. Returns {w,h} of the
// largest embedded raster, or null if the SVG is pure vector.
function detectEmbeddedRaster(svgText){
  if(svgText.indexOf('<image') === -1) return null;   // snelle weg: geen ingesloten bitmaps
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, 'image/svg+xml');
  const images = doc.querySelectorAll('image');
  if(!images.length) return null;
  let maxW = 0, maxH = 0;
  images.forEach(img=>{
    const w = parseFloat(img.getAttribute('width')) || 0;
    const h = parseFloat(img.getAttribute('height')) || 0;
    if(w * h > maxW * maxH){ maxW = w; maxH = h; }
  });
  return maxW > 0 ? { w: maxW, h: maxH } : null;
}

/* Witrand (in mm) die we nog als anti-aliasing-ruis beschouwen. Alles
   daarboven is echte loze ruimte en moet weg.

   WAAROM ABSOLUUT EN NIET PROCENTUEEL (fix v2.56.3):
   tot v2.56.2 gold een drempel van 3% van de paginabreedte. Die schaalt
   mee met het artboard en is daardoor onbruikbaar voor print: op een
   artboard van 247 mm is 3% ruim 7 mm. Een klantbestand met 247 mm
   artboard en 239,4 mm inkt (1,6% witrand) bleef zo ongecropt staan —
   de klant bestelde 24,7 cm en kreeg 24,0 cm bedrukking. Bij print telt
   de absolute afwijking in mm, niet de verhouding tot het artboard. */
const AUTOCROP_TOLERANCE_MM = 0.3;

/* Is de gemeten transparante rand klein genoeg om te negeren?
   Controleert alle VIER de zijden apart (de oude regel keek alleen naar
   links/boven plus de totale breedte, waardoor een brede rand rechts kon
   wegvallen tegen een smalle rand links).
   pxPerMm onbekend → 3px, wat neerkomt op een pure anti-aliasing-rand. */
function autocropBorderNegligible(minX, minY, maxX, maxY, w, h, pxPerMm){
  const tolPx = (pxPerMm && pxPerMm > 0) ? AUTOCROP_TOLERANCE_MM * pxPerMm : 3;
  return minX <= tolPx && minY <= tolPx &&
         (w - 1 - maxX) <= tolPx && (h - 1 - maxY) <= tolPx;
}

/* Auto-crop: detect transparent bounding box and trim empty space.
   Works for both raster images and SVG groups.
   opts.pxPerMm — canvasresolutie, bepaalt de tolerantie in pixels.
   Callback receives (croppedObj, newNaturalW, newNaturalH). */
function autoCropRaster(obj, callback, opts){
  // SVG groups are now cropped via autoCropSvg (viewBox adjustment) before Fabric loading
  if(obj.type !== 'image'){
    callback(obj, obj.width, obj.height);
    return;
  }
  const el = obj.getElement();
  const w = el.naturalWidth || el.width || 1;
  const h = el.naturalHeight || el.height || 1;
  const tmp = document.createElement('canvas');
  tmp.width = w; tmp.height = h;
  const ctx = tmp.getContext('2d');
  ctx.drawImage(el, 0, 0);
  const imgData = ctx.getImageData(0, 0, w, h);
  const px = imgData.data;
  // Find bounding box of non-transparent pixels (alpha > 10)
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for(let y = 0; y < h; y++){
    for(let x = 0; x < w; x++){
      if(px[(y * w + x) * 4 + 3] > 10){
        if(x < minX) minX = x;
        if(x > maxX) maxX = x;
        if(y < minY) minY = y;
        if(y > maxY) maxY = y;
      }
    }
  }
  // Croppen zodra de witrand groter is dan AUTOCROP_TOLERANCE_MM
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const pxPerMm = (opts && opts.pxPerMm) || 0;
  if(maxX < minX || maxY < minY){
    // Volledig transparant — niets te croppen
    callback(obj, w, h);
    return;
  }
  if(autocropBorderNegligible(minX, minY, maxX, maxY, w, h, pxPerMm)){
    // Verwaarloosbare rand (anti-aliasing) — overslaan, scheelt een re-encode
    callback(obj, w, h);
    return;
  }
  if(cropW <= 0 || cropH <= 0){
    callback(obj, w, h);
    return;
  }
  // Crop
  const cropped = document.createElement('canvas');
  cropped.width = cropW;
  cropped.height = cropH;
  const cctx = cropped.getContext('2d');
  cctx.drawImage(tmp, minX, minY, cropW, cropH, 0, 0, cropW, cropH);
  fabric.Image.fromURL(cropped.toDataURL('image/png'), newImg=>{
    callback(newImg, cropW, cropH);
  }, { crossOrigin:'anonymous' });
}

/* Auto-crop SVG by adjusting the viewBox to remove fully transparent padding.
   Uses the browser's native SVG renderer for accurate pixel bounds, then
   modifies the viewBox and width/height attributes in the SVG text.
   Returns the (possibly modified) SVG text via callback.
   This approach avoids Fabric clipPath artifacts (fading, misalignment).

   v2.59.0 — strak bijsnijden in twee passes. Tot nu toe werd het HELE
   artboard op max 1200px gerenderd en kwam er een veiligheidsmarge in
   pixels omheen. Bij SVG's zonder fysieke maat (alleen een viewBox) was die
   marge 0,4% van de grootste renderzijde: op een artboard van 1491×2109 =
   7px ≈ 8,8 eenheden rondom. Gevolg: het selectiekader zat niet strak en
   een logo dat op 10 cm stond, printte 9,62 cm breed.
   Nu: (1) grove pass zoals voorheen om de inkt te vinden, (2) alleen dát
   gebied opnieuw renderen op hoge resolutie en daar de exacte inktrand
   meten. Geen pixelmarge meer: de render bevat strokes, filters en
   anti-aliasing al, dus de gemeten rand ís de zichtbare rand (afronding
   naar buiten op ≤1 scherpe pixel, ver onder 0,1 mm). */
const AUTOCROP_SVG_FINE_MAX_PX = 4000;       // langste zijde scherpe pass
const AUTOCROP_SVG_FINE_MAX_AREA = 8000000;  // ≈32MB RGBA, ruim binnen budget

function _autoCropSvgRender(svgText, w, h){
  return new Promise((resolve, reject)=>{
    const url = URL.createObjectURL(new Blob([svgText], { type:'image/svg+xml' }));
    const img = new Image();
    img.width = w; img.height = h;
    img.onload = ()=>{
      try{
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        const px = ctx.getImageData(0, 0, w, h).data;
        // Bounding box van elke niet-volledig-transparante pixel (alpha > 0)
        let minX = w, minY = h, maxX = -1, maxY = -1;
        for(let y = 0; y < h; y++){
          const row = y * w * 4;
          for(let x = 0; x < w; x++){
            if(px[row + x * 4 + 3] > 0){
              if(x < minX) minX = x;
              if(x > maxX) maxX = x;
              if(y < minY) minY = y;
              if(y > maxY) maxY = y;
            }
          }
        }
        resolve({ minX, minY, maxX, maxY });
      }catch(e){ URL.revokeObjectURL(url); reject(e); }
    };
    img.onerror = ()=>{ URL.revokeObjectURL(url); reject(new Error('SVG render mislukt')); };
    img.src = url;
  });
}

function autoCropSvg(svgText, callback){
  // Parse viewBox from SVG
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgText, 'image/svg+xml');
  const svgEl = doc.querySelector('svg');
  if(!svgEl){ callback(svgText); return; }
  const vb = svgEl.getAttribute('viewBox');
  if(!vb){ callback(svgText); return; }
  const vbParts = vb.split(/[\s,]+/).map(Number);
  if(vbParts.length !== 4 || vbParts.some(isNaN)){ callback(svgText); return; }
  const [vbX, vbY, vbW, vbH] = vbParts;
  if(!(vbW > 0 && vbH > 0)){ callback(svgText); return; }

  (async ()=>{
    // ── Pass 1: grof, heel artboard (zelfde resolutie als voorheen) ──
    const renderW = Math.min(1200, Math.max(400, Math.round(vbW * 2)));
    const renderH = Math.max(1, Math.round(renderW * (vbH / vbW)));
    const coarse = await _autoCropSvgRender(svgText, renderW, renderH);
    if(coarse.maxX < coarse.minX || coarse.maxY < coarse.minY){ callback(svgText, null); return; }

    // Uitsnede voor de scherpe pass: grove bbox + 2 grove pixels marge
    // (vangt anti-aliasing die in de grove render net onder alpha 1 viel)
    const uX = vbW / renderW, uY = vbH / renderH;
    const fx0 = Math.max(vbX, vbX + (coarse.minX - 2) * uX);
    const fy0 = Math.max(vbY, vbY + (coarse.minY - 2) * uY);
    const fx1 = Math.min(vbX + vbW, vbX + (coarse.maxX + 3) * uX);
    const fy1 = Math.min(vbY + vbH, vbY + (coarse.maxY + 3) * uY);
    const fW = fx1 - fx0, fH = fy1 - fy0;

    // ── Pass 2: scherp, alleen het inktgebied ──
    let s = AUTOCROP_SVG_FINE_MAX_PX / Math.max(fW, fH);
    if(fW * s * fH * s > AUTOCROP_SVG_FINE_MAX_AREA) s = Math.sqrt(AUTOCROP_SVG_FINE_MAX_AREA / (fW * fH));
    const fineW = Math.max(1, Math.round(fW * s));
    const fineH = Math.max(1, Math.round(fH * s));
    const fineDoc = parser.parseFromString(svgText, 'image/svg+xml');
    const fineEl = fineDoc.querySelector('svg');
    fineEl.setAttribute('viewBox', `${fx0} ${fy0} ${fW} ${fH}`);
    fineEl.setAttribute('width', String(fineW));
    fineEl.setAttribute('height', String(fineH));
    fineEl.setAttribute('preserveAspectRatio', 'none');
    const fine = await _autoCropSvgRender(new XMLSerializer().serializeToString(fineEl), fineW, fineH);

    let cropVbX, cropVbY, cropVbW, cropVbH;
    if(fine.maxX >= fine.minX && fine.maxY >= fine.minY){
      const fuX = fW / fineW, fuY = fH / fineH;
      cropVbX = fx0 + fine.minX * fuX;
      cropVbY = fy0 + fine.minY * fuY;
      cropVbW = (fine.maxX - fine.minX + 1) * fuX;
      cropVbH = (fine.maxY - fine.minY + 1) * fuY;
    } else {
      // Zou niet moeten gebeuren; val terug op de grove meting zonder marge
      cropVbX = vbX + coarse.minX * uX;
      cropVbY = vbY + coarse.minY * uY;
      cropVbW = (coarse.maxX - coarse.minX + 1) * uX;
      cropVbH = (coarse.maxY - coarse.minY + 1) * uY;
    }

    // Niets (meetbaars) weg te snijden? Dan het origineel ongewijzigd laten.
    // Drempel: 0,05% van de viewBox per zijde — puur afrondingsruis.
    const epsX = vbW * 0.0005, epsY = vbH * 0.0005;
    if(cropVbX - vbX <= epsX && cropVbY - vbY <= epsY &&
       (vbX + vbW) - (cropVbX + cropVbW) <= epsX && (vbY + vbH) - (cropVbY + cropVbH) <= epsY){
      callback(svgText, null); return;
    }

    // Set viewBox to start at 0,0 and wrap all children in a translate group.
    // This ensures Fabric's internal path coordinates are near the origin,
    // which avoids costly coordinate transforms on every render frame.
    svgEl.setAttribute('viewBox', `0 0 ${cropVbW} ${cropVbH}`);
    // Wrap all child elements in a <g> with translate to shift content to origin
    const wrapG = doc.createElementNS('http://www.w3.org/2000/svg', 'g');
    wrapG.setAttribute('transform', `translate(${-cropVbX},${-cropVbY})`);
    while(svgEl.firstChild) wrapG.appendChild(svgEl.firstChild);
    svgEl.appendChild(wrapG);

    // Update width/height if present (to preserve physical size ratio)
    if(svgEl.hasAttribute('width') && svgEl.hasAttribute('height')){
      const wAttr = svgEl.getAttribute('width');
      const hAttr = svgEl.getAttribute('height');
      const wNum = parseFloat(wAttr);
      const hNum = parseFloat(hAttr);
      if(!isNaN(wNum) && !isNaN(hNum)){
        const wUnit = wAttr.replace(/[\d.\-+e]+/i, '').trim();
        const hUnit = hAttr.replace(/[\d.\-+e]+/i, '').trim();
        svgEl.setAttribute('width', `${(wNum * (cropVbW / vbW)).toFixed(4)}${wUnit}`);
        svgEl.setAttribute('height', `${(hNum * (cropVbH / vbH)).toFixed(4)}${hUnit}`);
      }
    }

    const croppedSvg = new XMLSerializer().serializeToString(svgEl);
    // Pass crop bounds as fraction of original viewBox (for PDF export clipping)
    const cropFracs = { x: cropVbX / vbW, y: cropVbY / vbH, w: cropVbW / vbW, h: cropVbH / vbH };
    callback(croppedSvg, cropFracs);
  })().catch(err=>{
    console.warn('[GSB] autoCropSvg mislukt, SVG ongewijzigd geladen:', err && err.message);
    callback(svgText, null);
  });
}

/* ── Bulk mode: defers expensive per-item operations during large uploads ── */
let _bulkMode = false;
let _bulkCount = 0;

/* Importmaat: altijd 1-op-1 (v2.66.5).
   Een upload houdt zijn echte maat uit het bestand. Alleen als het bestand
   groter is dan het vel, verkleinen we, en dan precies tot het past (niet
   meer naar 90% van de velbreedte zoals voorheen). Een DTF-rol groeit in de
   lengte mee, dus daar telt alleen de breedte; A3/A4/A5 hebben een vaste
   hoogte. Afrondingsverschillen pt→mm (A3-artboard = 297,0007 mm) tot
   0,5 mm boven de velmaat zetten we stil op de velmaat, anders weigert de
   plekzoeker een vel-vullend bestand. */
const IMPORT_FIT_TOL_MM = 0.5;
function fitImportToSheet(name, mmW, mmH){
  const sw = state.sheet.w, sh = state.sheet.h;
  const fixedH = !SHEET_FORMATS[state.sheetFormat]?.isDTF;
  let s = 1;
  if(mmW > sw) s = Math.min(s, sw / mmW);
  if(fixedH && mmH > sh) s = Math.min(s, sh / mmH);
  if(s >= 1) return [mmW, mmH];
  const overW = mmW - sw, overH = fixedH ? mmH - sh : 0;
  if(Math.max(overW, overH) > IMPORT_FIT_TOL_MM){
    toast(t('importScaledDown', name, Math.floor(s * 1000) / 10), 'warn', 6000);
  }
  // Exact op de velmaat landen, zonder zwevende-kommarest erboven
  const w = Math.min(mmW * s, sw);
  const h = fixedH ? Math.min(mmH * s, sh) : mmH * s;
  return [w, h];
}

function placeImage(obj, name, mmW, mmH, naturalW, naturalH, presetSpot){
  // presetSpot: vooraf berekende plek (batch-plaatsing) — slaat de zoektocht naar een vrije plek over
  const spot = presetSpot || ensureSpotOnAnySheet(mmW, mmH);
  if(!spot) return;
  const id = ++idCounter;
  obj._id = id;
  obj._originalId = id;
  obj._name = name;
  obj._naturalW = naturalW;
  obj._naturalH = naturalH;
  obj._mmW = mmW;
  obj._mmH = mmH;
  if(obj._svgSource) svgSourceStore.set(id, obj._svgSource);
  if(obj._svgSource && !pristineSvgStore.has(id)) pristineSvgStore.set(id, obj._svgSource);
  obj._mmLeft = spot.x;
  obj._mmTop  = spot.y;
  obj.set({ originX:'left', originY:'top' });
  obj.scaleX = (mmW * displayPxPerMm) / obj.width;
  obj.scaleY = (mmH * displayPxPerMm) / obj.height;
  obj.left = spot.x * displayPxPerMm;
  obj.top  = spot.y * displayPxPerMm;
  attachObjListeners(obj);
  canvas.add(obj);
  registerLogo(obj);
  if(!presetSpot){ autoDarkBgForWhiteLogo(obj); autoExtendIfNeeded(); }
  if(_bulkMode){
    // In bulk mode: skip per-item render, undo push, item list, summary
    _bulkCount++;
    // Render canvas every 25 items to show progress
    if(_bulkCount % 25 === 0){
      canvas.requestRenderAll();
      updateInfoBar();
    }
  } else {
    canvas.setActiveObject(obj);
    canvas.requestRenderAll();
    renderItemList();
    checkDpi(obj);
    updateInfoBar();
    updateSummary();
    pushUndo();
  }
}

/* Voegt een lijst SVG's toe (bv. een cijferreeks uit de teksteditor).
   Meer dan 10 items → bulk-modus: één keer renderen, één undo-stap, voortgang in beeld. */
function gsbAddSvgBatch(items, onDone){
  const n = items.length;
  if(!n){ if(onDone) onDone(0); return; }
  if(n <= 10){
    items.forEach(it=> loadSvg(it.svg, it.name, it.params));
    if(onDone) onDone(n);
    return;
  }
  // Snelle weg: alle posities vooraf berekenen (rijen van links naar rechts) i.p.v.
  // per object een vrije plek zoeken — dat laatste loopt kwadratisch op bij honderden objecten.
  const spots = _batchShelfSpots(items);
  _bulkMode = true;
  _bulkCount = 0;
  showLogoLoading(`0 / ${n} laden…`);
  let loaded = 0;
  const origHide = window._origHideLogoLoading || hideLogoLoading;
  if(!window._origHideLogoLoading) window._origHideLogoLoading = hideLogoLoading;
  window.hideLogoLoading = hideLogoLoading = function(){
    loaded++;
    if(loaded < n){
      if(loaded % 10 === 0) showLogoLoading(`${loaded} / ${n} laden…`);
    } else {
      window.hideLogoLoading = hideLogoLoading = origHide;
      origHide();
      _finishBulk();
      if(spots){
        // Witte tekst → preview-achtergrond zwart (één keer i.p.v. per object)
        const last = canvas.getObjects().filter(o=>o._mmW).pop();
        if(last) autoDarkBgForWhiteLogo(last);
      }
      if(onDone) onDone(n);
    }
  };
  let i = 0;
  (function next(){
    const end = Math.min(i + 40, n);
    for(; i < end; i++) loadSvg(items[i].svg, items[i].name, items[i].params, spots ? spots[i] : undefined);
    if(i < n) setTimeout(next, 0);
  })();
}
/* Rijen-indeling (links→rechts, boven→onder) onder de bestaande inhoud.
   Geeft null als het niet past (vaste vellen) of items ontbreken aan maten → dan de gewone, trage plaatsing. */
function _batchShelfSpots(items){
  if(!items.every(it => it.mmW > 0 && it.mmH > 0)) return null;
  const gap = state.gapMm || 0, W = state.sheet.w;
  const hasContent = canvas.getObjects().some(o => o._mmW);
  let x = 0, y = hasContent ? getContentBottomMm() + gap : 0, rowH = 0;
  const spots = [];
  for(const it of items){
    if(it.mmW > W) return null;
    if(x > 0 && x + it.mmW > W + 0.01){ x = 0; y += rowH + gap; rowH = 0; }
    spots.push({ x, y });
    x += it.mmW + gap;
    if(it.mmH > rowH) rowH = it.mmH;
  }
  const bottom = y + rowH;
  const isDTF = !!SHEET_FORMATS[state.sheetFormat]?.isDTF;
  if(isDTF){
    const needed = bottom + (state.gapMm || 5);
    if(needed > MAX_LENGTH_MM) return null;
    if(needed > state.sheet.h) growRoll(Math.ceil(needed / 1000) * 1000 - state.sheet.h);
  } else if(bottom > state.sheet.h){
    return null;
  }
  return spots;
}
window.gsbAddSvgBatch = gsbAddSvgBatch;

function _finishBulk(){
  _bulkMode = false;
  canvas.requestRenderAll();
  renderItemList();
  updateInfoBar();
  updateSummary();
  pushUndo();
  _bulkCount = 0;
}

/* Debounced UI rebuild — during drag/scale/rotate the mm values update
   dozens of times per second.  We sync the raw numbers immediately (so
   they're correct when the gesture ends) but defer the expensive DOM
   rebuilds to a single requestAnimationFrame + trailing timeout. */
let _syncUiRafId = null;
let _syncUiTimer = null;
function _debouncedUiRebuild(){
  if(_syncUiRafId) cancelAnimationFrame(_syncUiRafId);
  clearTimeout(_syncUiTimer);
  _syncUiRafId = requestAnimationFrame(()=>{
    renderSelectedPanel();
    updateInfoBar();
    _syncUiRafId = null;
  });
  // Rebuild item list less often — it's heavier (thumbnails)
  _syncUiTimer = setTimeout(()=>{ renderItemList(); }, 200);
}

/* Visual mm dimensions: at 90°/270° these are swapped vs logical _mmW/_mmH.
   Use whenever you need the axis-aligned bounding box in mm (e.g. extent calcs). */
/* v2.66.8: geldt nu voor elke hoek (handmatige modus), niet alleen 0/90/180/270.
   Bij een rechte hoek is de uitkomst dezelfde als voorheen. */
function _visMm(mmW, mmH, angle){
  const a = (((angle || 0) % 360) + 360) % 360;
  if(a % 90 === 0) return (a === 90 || a === 270) ? { w: mmH, h: mmW } : { w: mmW, h: mmH };
  const r = a * Math.PI / 180, c = Math.abs(Math.cos(r)), s = Math.abs(Math.sin(r));
  return { w: mmW * c + mmH * s, h: mmW * s + mmH * c };
}
function visMmW(o){ return _visMm(o._mmW, o._mmH, o.angle).w; }
function visMmH(o){ return _visMm(o._mmW, o._mmH, o.angle).h; }

/* Logische (ongedraaide) maat van een logo in mm, uit breedte x schaal.
   Tot v2.66.8 kwam die uit het omhullende vak. Dat klopt alleen bij 0/90/180/270:
   bij een vrije hoek is het vak groter dan het logo, en werd het logo bij de
   volgende herindeling echt vervormd. Werkt ook binnen een meervoudige selectie. */
function _logicalMm(o){
  const d = fabric.util.qrDecompose(o.calcTransformMatrix());
  return { w: (o.width * Math.abs(d.scaleX)) / displayPxPerMm, h: (o.height * Math.abs(d.scaleY)) / displayPxPerMm };
}

/* Verhouding (breedte/hoogte) die het logo van zichzelf heeft. */
function _refRatios(o){
  const out = [];
  if(o._naturalW > 0 && o._naturalH > 0) out.push(o._naturalW / o._naturalH);
  if(o.width > 0 && o.height > 0) out.push(o.width / o.height);
  return out;
}
/* Hoeveel wijkt de maat op het vel af van de eigen verhouding? 0 = klopt.
   We nemen de kleinste afwijking: kopieen als PNG hebben afgeronde pixelmaten. */
function _ratioDeviation(o){
  if(!(o._mmW > 0 && o._mmH > 0)) return 0;
  const refs = _refRatios(o);
  if(!refs.length) return 0;
  const cur = o._mmW / o._mmH;
  return Math.min(...refs.map(r => Math.abs(cur / r - 1)));
}
const RATIO_TOLERANCE = 0.03;
/* Logo's die uit verhouding staan, een regel per logo (niet per kopie). */
function _ratioOffLogos(){
  const seen = new Map();
  canvas.getObjects().forEach(o => {
    if(!o._mmW) return;
    const oid = o._originalId || o._id;
    if(seen.has(oid)) return;
    const dev = _ratioDeviation(o);
    if(dev > RATIO_TOLERANCE) seen.set(oid, { name: o._name || ('logo ' + oid), mmW: o._mmW, mmH: o._mmH, dev });
  });
  return [...seen.values()];
}

function syncMmFromPx(obj){
  // Use axis-aligned bounding rect for position.
  const r = obj.getBoundingRect(true, true);
  obj._mmLeft = r.left / displayPxPerMm;
  obj._mmTop  = r.top  / displayPxPerMm;
  // _mmW/_mmH are ALWAYS LOGICAL (unrotated): uit de schaal, niet uit het
  // omhullende vak (v2.66.8, zie _logicalMm).
  const lm = _logicalMm(obj);
  obj._mmW = lm.w;
  obj._mmH = lm.h;
  autoExtendIfNeeded();
  _debouncedUiRebuild();
  // NB: checkDpi is fired from placeImage and setSizeMm, not here — moving
  // triggers syncMmFromPx dozens of times and we don't want toast spam.
}

function findFreeSpotOrNull(mmW, mmH){
  if(mmW > state.sheet.w || mmH > state.sheet.h) return null;
  const gap = state.gapMm || 0;
  const sheetW = state.sheet.w, sheetH = state.sheet.h;

  // Collect candidate positions: edges of existing objects + gap.
  // This finds gaps efficiently even with mixed sizes.
  const xCandidates = new Set([0]);
  const yCandidates = new Set([0]);
  const objs = canvas.getObjects();
  for(const o of objs){
    if(!o._mmW) continue;
    xCandidates.add(Math.round((o._mmLeft + visMmW(o) + gap) * 10) / 10);
    xCandidates.add(Math.round(o._mmLeft * 10) / 10);
    yCandidates.add(Math.round((o._mmTop + visMmH(o) + gap) * 10) / 10);
    yCandidates.add(Math.round(o._mmTop * 10) / 10);
  }

  // Sort candidates
  const xs = [...xCandidates].filter(x => x + mmW <= sheetW + 0.01).sort((a,b) => a-b);
  const ys = [...yCandidates].filter(y => y + mmH <= sheetH + 0.01).sort((a,b) => a-b);

  // Scan top-to-bottom, left-to-right on candidate positions
  for(const y of ys){
    for(const x of xs){
      if(!overlapsAny(x, y, mmW, mmH)) return {x, y};
    }
  }

  // Fallback: fine grid scan (catches positions between object edges)
  const step = Math.max(2, Math.floor(Math.min(mmW, mmH) / 3) || 2);
  const maxY = sheetH - mmH;
  const maxX = sheetW - mmW;
  for(let y=0; y<=maxY; y+=step){
    for(let x=0; x<=maxX; x+=step){
      if(!overlapsAny(x,y,mmW,mmH)) return {x,y};
    }
  }
  return null;
}

function findFreeSpot(mmW, mmH){
  return findFreeSpotOrNull(mmW, mmH) || {x:0,y:0};
}

/* Smart rotation-aware batch packer — uses bestLayout (same algorithm
   as the "vul vel" button) for dense packing, then filters out slots
   that overlap existing obstacles, then fills any remaining gaps with
   a fine-grained fallback scan (still rotation-aware).

   Takes optional `existingBoxes` parameter so callers can run the packer
   without relying on canvas.getObjects() — useful when pre-computing
   layouts for overflow sheets.

   Returns an array of { x, y, w, h, rotated } slots in mm. A `rotated`
   slot has swapped dimensions: w = original mmH, h = original mmW. The
   caller must place the clone with angle=90 and center origin. */
function packSpotsSmart(mmW, mmH, count, existingBoxes){
  if(count <= 0) return [];
  const sheetW = state.sheet.w, sheetH = state.sheet.h;
  const nativeFits = mmW <= sheetW && mmH <= sheetH;
  const rotatedFits = mmH <= sheetW && mmW <= sheetH;
  if(!nativeFits && !rotatedFits) return [];

  const gap = state.gapMm || 0;

  // Snapshot obstacle boxes (expanded by half-gap on each side for spacing).
  let obstacles = existingBoxes;
  if(!obstacles){
    obstacles = [];
    const objs = canvas.getObjects();
    for(let i=0; i<objs.length; i++){
      const o = objs[i];
      if(!o._mmW) continue;
      // _mmW/_mmH are LOGICAL; _mmLeft/_mmTop are VISUAL (from getBoundingRect).
      // Obstacle boxes need VISUAL dimensions.
      const oa = ((o.angle || 0) % 360 + 360) % 360;
      const oSwapped = (oa > 45 && oa < 135) || (oa > 225 && oa < 315);
      const visW = oSwapped ? o._mmH : o._mmW;
      const visH = oSwapped ? o._mmW : o._mmH;
      obstacles.push({
        x1: o._mmLeft, y1: o._mmTop,
        x2: o._mmLeft + visW, y2: o._mmTop + visH,
      });
    }
  }

  // ----------------------------------------------------------------
  // Row-by-row strip packing with obstacle awareness.
  //
  // For each candidate row (y position), scan left-to-right and place
  // logos wherever they fit without overlapping obstacles or previously
  // placed logos. Try both orientations per row and pick the one that
  // packs more. This fills gaps naturally because every valid position
  // is tested, not just grid-aligned ones.
  // ----------------------------------------------------------------

  const placed = []; // {x1,y1,x2,y2} of placed logos (with gap)

  // Spatial grid for fast overlap detection — avoids O(n) scan per check
  const GRID_CELL = 50; // mm per grid cell
  const gridCols = Math.ceil(sheetW / GRID_CELL) + 1;
  const gridRows = Math.ceil(sheetH / GRID_CELL) + 1;
  const obstacleGrid = new Map();
  const placedGrid = new Map();

  const _gridKey = (col, row) => col * 10000 + row;
  const _insertIntoGrid = (grid, box) => {
    const c0 = Math.max(0, Math.floor(box.x1 / GRID_CELL));
    const c1 = Math.min(gridCols - 1, Math.floor(box.x2 / GRID_CELL));
    const r0 = Math.max(0, Math.floor(box.y1 / GRID_CELL));
    const r1 = Math.min(gridRows - 1, Math.floor(box.y2 / GRID_CELL));
    for(let c = c0; c <= c1; c++){
      for(let r = r0; r <= r1; r++){
        const k = _gridKey(c, r);
        let arr = grid.get(k);
        if(!arr){ arr = []; grid.set(k, arr); }
        arr.push(box);
      }
    }
  };

  // Insert all obstacles into the spatial grid (expanded by gap)
  for(const b of obstacles){
    _insertIntoGrid(obstacleGrid, {
      x1: b.x1 - gap, y1: b.y1 - gap,
      x2: b.x2 + gap, y2: b.y2 + gap,
      _orig: b,
    });
  }

  const overlaps = (x, y, w, h)=>{
    const bx1 = x, by1 = y, bx2 = x + w, by2 = y + h;
    // Check obstacle grid
    const c0 = Math.max(0, Math.floor(bx1 / GRID_CELL));
    const c1 = Math.min(gridCols - 1, Math.floor(bx2 / GRID_CELL));
    const r0 = Math.max(0, Math.floor(by1 / GRID_CELL));
    const r1 = Math.min(gridRows - 1, Math.floor(by2 / GRID_CELL));
    const checked = new Set();
    for(let c = c0; c <= c1; c++){
      for(let r = r0; r <= r1; r++){
        const k = _gridKey(c, r);
        const oArr = obstacleGrid.get(k);
        if(oArr) for(const b of oArr){
          if(checked.has(b)) continue;
          checked.add(b);
          if(bx2 > b.x1 && bx1 < b.x2 && by2 > b.y1 && by1 < b.y2) return true;
        }
        const pArr = placedGrid.get(k);
        if(pArr) for(const b of pArr){
          if(checked.has(b)) continue;
          checked.add(b);
          if(bx2 > b.x1 && bx1 < b.x2 && by2 > b.y1 && by1 < b.y2) return true;
        }
      }
    }
    return false;
  };

  // For a given row y-position and block dimensions, scan left-to-right
  // and return all non-overlapping positions found.
  const scanRow = (y, bw, bh, rotated)=>{
    if(bw > sheetW || bh > sheetH) return [];
    if(y + bh > sheetH + 0.01) return [];
    const spots = [];
    let x = 0;
    while(x + bw <= sheetW + 0.01){
      if(!overlaps(x, y, bw, bh)){
        spots.push({ x, y, w: bw, h: bh, rotated });
        x += bw + gap;
      } else {
        // Step forward by 1mm to find the next gap
        x += 1;
      }
    }
    return spots;
  };

  const _addPlaced = (x, y, w, h) => {
    const box = { x1: x - gap, y1: y - gap, x2: x + w + gap, y2: y + h + gap };
    placed.push(box);
    _insertIntoGrid(placedGrid, box);
  };

  // bestLayout for empty-sheet baseline (fast grid, no obstacles).
  // We use this first for maximum density when no obstacles exist.
  const results = [];
  if(obstacles.length === 0){
    const layout = bestLayout(mmW, mmH, gap, sheetW, sheetH);
    for(let i=0; i<layout.length && results.length < count; i++){
      const p = layout[i];
      results.push(p);
      _addPlaced(p.x, p.y, p.w, p.h);
    }
    return results.slice(0, count);
  }

  // With obstacles: row-by-row scan.
  // Collect all candidate Y positions where a row could start:
  //   - y=0
  //   - bottom edge of every obstacle + gap
  //   - bottom edge of every placed logo + gap
  // This ensures we try rows that start right below obstacles.
  const candidateYs = new Set([0]);
  for(const b of obstacles){
    candidateYs.add(Math.ceil(b.y2 + gap));
  }
  // Also add regular grid rows for both orientations
  const heights = new Set();
  if(nativeFits) heights.add(mmH);
  if(rotatedFits) heights.add(mmW);
  for(const h of heights){
    for(let y = 0; y + h <= sheetH + 0.01; y += h + gap){
      candidateYs.add(Math.round(y * 100) / 100);
    }
  }

  // Sort Y candidates
  const sortedYs = [...candidateYs].sort((a,b) => a - b);

  // For each Y position, try both orientations and greedily place logos
  for(const y of sortedYs){
    if(results.length >= count) break;

    // Try both orientations, pick whichever places more in this row
    let bestRow = [];
    if(nativeFits){
      const row = scanRow(y, mmW, mmH, false);
      if(row.length > bestRow.length) bestRow = row;
    }
    if(rotatedFits){
      const row = scanRow(y, mmH, mmW, true);
      if(row.length > bestRow.length) bestRow = row;
    }

    // Place the winning row's logos
    for(const spot of bestRow){
      if(results.length >= count) break;
      // Double-check (placed array grew since scanRow ran)
      if(!overlaps(spot.x, spot.y, spot.w, spot.h)){
        results.push(spot);
        _addPlaced(spot.x, spot.y, spot.w, spot.h);
      }
    }
  }

  // Final sweep: try placing in any remaining gaps with 5mm step (was 1mm).
  // Uses both orientations in a single pass. 5mm is a good balance between
  // gap-filling precision and performance at high object counts.
  if(results.length < count){
    const STEP = 5; // mm step for final sweep (was 1mm — too slow at 400+ items)
    const tryFill = (bw, bh, rotated)=>{
      if(bw > sheetW || bh > sheetH) return;
      for(let y = 0; y + bh <= sheetH + 0.01 && results.length < count; y += STEP){
        for(let x = 0; x + bw <= sheetW + 0.01 && results.length < count; x += STEP){
          if(!overlaps(x, y, bw, bh)){
            results.push({ x, y, w: bw, h: bh, rotated });
            _addPlaced(x, y, bw, bh);
            x += bw + gap - STEP; // jump past placed logo
          }
        }
      }
    };
    if(nativeFits) tryFill(mmW, mmH, false);
    if(rotatedFits && results.length < count) tryFill(mmH, mmW, true);
  }

  return results;
}

/* Back-compat wrapper — caller code that used packSpotsOnCurrentSheet
   continues to work. */
function packSpotsOnCurrentSheet(mmW, mmH, count){
  return packSpotsSmart(mmW, mmH, count);
}

/* ensureSpotOnAnySheet — synchronous helper. Tries the current tab first;
   if full AND we're in multi-sheet mode (55×100 DTF only), saves the current
   tab, pushes a NEW blank tab, switches to it, and returns a spot on it.
   Returns null if we're single-sheet and the sheet is full.
   Callers can safely call canvas.add(...) right after this returns because
   Single canvas mode: return free spot or null (no sheet spilling). */
function ensureSpotOnAnySheet(mmW, mmH){
  let spot = findFreeSpotOrNull(mmW, mmH);
  if(spot) return spot;

  const logoH = Math.min(mmW, mmH);
  if(logoH > state.sheet.w){ toast(t('sizeTooLarge'), 'error'); return null; }

  // Only DTF rolls can auto-extend
  if(SHEET_FORMATS[state.sheetFormat]?.isDTF){
    let tries = 0;
    while(!spot && state.sheet.h + 1000 <= MAX_LENGTH_MM && tries < 50){
      growRoll(1000);
      spot = findFreeSpotOrNull(mmW, mmH);
      tries++;
    }
  }
  if(!spot){
    toast(t('sheetFullNoSpill'), 'error');
    return null;
  }
  return spot;
}

// Grow the roll by deltaMm (in mm). Updates state, canvas, ruler, input field.
function growRoll(deltaMm){
  const newH = Math.min(MAX_LENGTH_MM, state.sheet.h + deltaMm);
  if(newH === state.sheet.h) return;
  state.sheet.h = newH;
  state.rollLengthM = newH / 1000;
  resizeSheet();
  const inp = document.getElementById('rollLengthInput');
  if(inp) inp.value = state.rollLengthM;
}

// Check if a live object overlaps any OTHER object on the canvas.
function hasOverlap(obj){
  const gap = state.gapMm || 0;
  const ax1 = obj._mmLeft - gap, ay1 = obj._mmTop - gap;
  const ax2 = obj._mmLeft + visMmW(obj) + gap, ay2 = obj._mmTop + visMmH(obj) + gap;
  return canvas.getObjects().some(o=>{
    if(o === obj || !o._mmW) return false;
    const bx1 = o._mmLeft, by1 = o._mmTop;
    const bx2 = o._mmLeft + visMmW(o), by2 = o._mmTop + visMmH(o);
    return !(ax2 <= bx1 || ax1 >= bx2 || ay2 <= by1 || ay1 >= by2);
  });
}

function overlapsAny(x,y,w,h){
  const gap = state.gapMm || 0;
  return canvas.getObjects().some(o=>{
    if(!o._mmW) return false;
    const ox1 = o._mmLeft - gap;
    const oy1 = o._mmTop - gap;
    const ox2 = o._mmLeft + visMmW(o) + gap;
    const oy2 = o._mmTop + visMmH(o) + gap;
    return !(x+w <= ox1 || x >= ox2 || y+h <= oy1 || y >= oy2);
  });
}

function calcEffectiveDpi(obj){
  // Pure vector SVG without embedded raster → infinite resolution.
  // Check _svgSource (or svgSourceStore fallback) regardless of type: after
  // rasterization for canvas performance, clones are fabric.Image but still
  // vector for export because the SVG source is in svgSourceStore.
  // Raster-bewerkte logo's exporteren als 300 DPI raster — geen vector meer.
  const svgSrc = obj._rasterEdited ? null : getSvgSource(obj);
  if(svgSrc && !obj._embeddedRasterW) return Infinity;
  // SVG with embedded raster → DPI based on the raster dimensions vs print size.
  if(svgSrc && obj._embeddedRasterW){
    return (obj._embeddedRasterW / obj._mmW) * MM_PER_INCH;
  }
  // PDF/AI rendered as raster but originally vector → treat as infinite DPI.
  if(obj._vectorOrigin && !obj._rasterEdited) return Infinity;
  return (obj._naturalW / obj._mmW) * MM_PER_INCH;
}
function dpiStatus(dpi){
  if(!isFinite(dpi)) return {label:'vector ✓', cls:'dpi-ok'};
  if(dpi >= 300) return {label:Math.round(dpi)+' dpi ✓', cls:'dpi-ok'};
  if(dpi >= 72)  return {label:Math.round(dpi)+' dpi', cls:'dpi-warn'};
  return {label:Math.round(dpi)+' dpi', cls:'dpi-bad'};
}
// Track which logos we've already warned about so the sticky DPI toast only
// appears once per logo. The user actively dismisses the toast, which releases
// the lock for that logo.
const warnedDpiIds = new Set();
function checkDpi(obj){
  if(!obj) return;
  const key = obj._originalId || obj._id;
  if(key == null) return;
  const dpi = calcEffectiveDpi(obj);
  if(!isFinite(dpi) || dpi >= 150) return;
  if(warnedDpiIds.has(key)) return;
  warnedDpiIds.add(key);
  toast(
    `${t('lowDpiWarn')} (${Math.round(dpi)} DPI). ${t('lowDpiMore')}`,
    'warn',
    0, // sticky — user closes it
    ()=>{ warnedDpiIds.delete(key); },
    t('lowDpiDismiss')
  );
}


/* =========================================================
   COLOR UTILITIES
   ========================================================= */
// Convert hex (#rrggbb) → {r,g,b}
function hexToRgb(hex){
  hex = hex.replace('#','');
  if(hex.length===3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
  const n = parseInt(hex,16);
  return { r:(n>>16)&255, g:(n>>8)&255, b:n&255 };
}
// Convert {r,g,b} → #rrggbb
function rgbToHex(r,g,b){
  return '#'+[r,g,b].map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
}
// Convert {r,g,b} → {c,m,y,k} (0-100)
function rgbToCmyk(r,g,b){
  const r1=r/255, g1=g/255, b1=b/255;
  const k=1-Math.max(r1,g1,b1);
  if(k>=1) return {c:0,m:0,y:0,k:100};
  return {
    c:Math.round(((1-r1-k)/(1-k))*100),
    m:Math.round(((1-g1-k)/(1-k))*100),
    y:Math.round(((1-b1-k)/(1-k))*100),
    k:Math.round(k*100)
  };
}
// Convert {c,m,y,k} (0-100) → {r,g,b}
function cmykToRgb(c,m,y,k){
  const c1=c/100, m1=m/100, y1=y/100, k1=k/100;
  return {
    r:Math.round(255*(1-c1)*(1-k1)),
    g:Math.round(255*(1-m1)*(1-k1)),
    b:Math.round(255*(1-y1)*(1-k1))
  };
}

// Extract unique fill/stroke colors from an SVG fabric group or a fabric.Image with _svgSource.
function extractSvgColors(group){
  const colors = new Map(); // normalized hex → count
  if(!group || !group._objects) return colors;

  // Helper: normalize any color value to lowercase 6-digit hex, or null
  const toNormHex = (v)=>{
    if(!v || v === 'none' || v === 'transparent') return null;
    if(typeof v === 'string'){
      if(v.startsWith('#')){
        return v.length===4 ? '#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3] : v.toLowerCase();
      }
      if(v.startsWith('rgb')){
        const m = v.match(/(\d+)/g);
        if(m && m.length>=3) return rgbToHex(+m[0],+m[1],+m[2]);
      }
    }
    return null;
  };

  const addColor = (hex)=>{
    if(hex) colors.set(hex, (colors.get(hex)||0)+1);
  };

  // Extract colors from a fabric.Gradient's colorStops
  const extractGradientColors = (grad)=>{
    if(!grad || !grad.colorStops) return;
    grad.colorStops.forEach(stop=>{
      const c = stop.color || stop.color;
      addColor(toNormHex(c));
    });
  };

  // Walk fabric sub-objects if available (fabric.Group)
  if(group._objects){
    const walk = (objs)=>{
      objs.forEach(o=>{
        if(o._objects) walk(o._objects);
        ['fill','stroke'].forEach(prop=>{
          const v = o[prop];
          if(!v || v === 'none' || v === 'transparent') return;
          // Fabric.Gradient object (from SVG <linearGradient>/<radialGradient>)
          if(typeof v === 'object' && v.colorStops){
            extractGradientColors(v);
            return;
          }
          addColor(toNormHex(v));
        });
      });
    };
    walk(group._objects);
  }

  // Also scan _svgSource for gradient stop-colors (catches defs not on fabric objects)
  if(group._svgSource){
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(group._svgSource, 'image/svg+xml');
      doc.querySelectorAll('stop').forEach(stop=>{
        const sc = stop.getAttribute('stop-color');
        addColor(toNormHex(sc));
        const style = stop.getAttribute('style');
        if(style){
          const m = style.match(/stop-color\s*:\s*([^;]+)/i);
          if(m) addColor(toNormHex(m[1].trim()));
        }
      });
    } catch(e){ /* ignore parse errors */ }
  }

  return colors;
}

// Replace a specific color in all paths of an SVG fabric group.
// Handles both direct fill/stroke colors AND gradient stop-colors.
// Also updates _svgSource so preview and export stay in sync.
/* Recolor an SVG source string: replace all occurrences of oldHex in
   fill, stroke, and stop-color attributes/styles. Returns updated SVG string.
   Used by recolorRaster and propagateRecolorToSiblings to keep _svgSource
   in sync for correct PDF export. */
// Color distance helper: Euclidean RGB distance between two hex colors
function _hexColorDist(hex1, hex2){
  const a = hexToRgb(hex1), b = hexToRgb(hex2);
  const dr = a.r - b.r, dg = a.g - b.g, db = a.b - b.b;
  return Math.sqrt(dr*dr + dg*dg + db*db);
}

// Match helper: returns true if hex matches target exactly OR within tolerance
function _hexMatches(hexVal, targetHex, tolerance){
  if(!hexVal) return false;
  if(hexVal === targetHex) return true;
  if(tolerance > 0) return _hexColorDist(hexVal, targetHex) <= tolerance;
  return false;
}

function recolorSvgSourceString(svgStr, oldHex, newHex, tolerance){
  if(!svgStr) return svgStr;
  svgStr = _ensureExplicitRootFill(svgStr); // v2.57.1 — zie aldaar
  const old = oldHex.toLowerCase();
  const tol = tolerance || 0;
  const normHex = (v)=>{
    if(!v || typeof v !== 'string') return null;
    if(v.startsWith('#')){
      return v.length===4 ? '#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3] : v.toLowerCase();
    }
    if(v.startsWith('rgb')){
      const m = v.match(/(\d+)/g);
      if(m && m.length>=3) return rgbToHex(+m[0],+m[1],+m[2]);
    }
    return null;
  };
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgStr, 'image/svg+xml');
    doc.querySelectorAll('*').forEach(el=>{
      ['fill','stroke'].forEach(attr=>{
        const val = el.getAttribute(attr);
        if(val && !val.startsWith('url') && _hexMatches(normHex(val), old, tol)){
          el.setAttribute(attr, newHex);
        }
      });
      const style = el.getAttribute('style');
      if(style){
        let changed = false;
        const newStyle = style.replace(/(fill|stroke)\s*:\s*([^;]+)/gi, (match, prop, val)=>{
          const trimmed = val.trim();
          if(!trimmed.startsWith('url') && _hexMatches(normHex(trimmed), old, tol)){
            changed = true; return prop + ':' + newHex;
          }
          return match;
        });
        if(changed) el.setAttribute('style', newStyle);
      }
    });
    doc.querySelectorAll('stop').forEach(stop=>{
      const sc = stop.getAttribute('stop-color');
      if(sc && _hexMatches(normHex(sc), old, tol)) stop.setAttribute('stop-color', newHex);
      const style = stop.getAttribute('style');
      if(style){
        const newStyle = style.replace(/stop-color\s*:\s*([^;]+)/gi, (match, val)=>{
          if(_hexMatches(normHex(val.trim()), old, tol)) return 'stop-color:' + newHex;
          return match;
        });
        if(newStyle !== style) stop.setAttribute('style', newStyle);
      }
    });
    return new XMLSerializer().serializeToString(doc.documentElement);
  } catch(e){
    console.warn('[GSB] Failed to recolor SVG source string:', e);
    return svgStr;
  }
}

function recolorSvgPaths(group, oldHex, newHex, tolerance){
  if(!group || !group._objects) return;
  const old = oldHex.toLowerCase();
  const tol = tolerance || 0;

  const normHex = (v)=>{
    if(!v || typeof v !== 'string') return null;
    if(v.startsWith('#')){
      return v.length===4 ? '#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3] : v.toLowerCase();
    }
    if(v.startsWith('rgb')){
      const m = v.match(/(\d+)/g);
      if(m && m.length>=3) return rgbToHex(+m[0],+m[1],+m[2]);
    }
    return null;
  };

  // Recolor gradient stop-colors on a fabric.Gradient object
  const recolorGradient = (grad)=>{
    if(!grad || !grad.colorStops) return false;
    let changed = false;
    grad.colorStops.forEach(stop=>{
      const hex = normHex(stop.color);
      if(_hexMatches(hex, old, tol)){ stop.color = newHex; changed = true; }
    });
    return changed;
  };

  const walk = (objs)=>{
    objs.forEach(o=>{
      if(o._objects) walk(o._objects);
      ['fill','stroke'].forEach(prop=>{
        const v = o[prop];
        if(!v || v === 'none' || v === 'transparent') return;
        // Fabric.Gradient — update stop colors
        if(typeof v === 'object' && v.colorStops){
          if(recolorGradient(v)) o.dirty = true;
          return;
        }
        // Direct color string
        const hex = normHex(v);
        if(_hexMatches(hex, old, tol)) o.set(prop, newHex);
      });
    });
  };
  walk(group._objects);
  group.dirty = true;
  canvas.requestRenderAll();

  // --- Keep _svgSource in sync (single source of truth for export) ---
  if(group._svgSource){
    try {
      const parser = new DOMParser();
      // v2.57.1: impliciete zwarte fill eerst uitschrijven — zie _ensureExplicitRootFill
      const doc = parser.parseFromString(_ensureExplicitRootFill(group._svgSource), 'image/svg+xml');

      // 1. Update fill/stroke attributes on all elements
      doc.querySelectorAll('*').forEach(el=>{
        ['fill','stroke'].forEach(attr=>{
          const val = el.getAttribute(attr);
          // Skip gradient references like url(#id)
          if(val && !val.startsWith('url') && _hexMatches(normHex(val), old, tol)){
            el.setAttribute(attr, newHex);
          }
        });
        // Inline style fill/stroke
        const style = el.getAttribute('style');
        if(style){
          let changed = false;
          const newStyle = style.replace(/(fill|stroke)\s*:\s*([^;]+)/gi, (match, prop, val)=>{
            const trimmed = val.trim();
            if(!trimmed.startsWith('url') && _hexMatches(normHex(trimmed), old, tol)){
              changed = true; return prop + ':' + newHex;
            }
            return match;
          });
          if(changed) el.setAttribute('style', newStyle);
        }
      });

      // 2. Update gradient <stop> elements (stop-color attribute + inline style)
      doc.querySelectorAll('stop').forEach(stop=>{
        // stop-color as attribute
        const sc = stop.getAttribute('stop-color');
        if(sc && _hexMatches(normHex(sc), old, tol)) stop.setAttribute('stop-color', newHex);
        // stop-color in inline style
        const style = stop.getAttribute('style');
        if(style){
          const newStyle = style.replace(/stop-color\s*:\s*([^;]+)/gi, (match, val)=>{
            if(_hexMatches(normHex(val.trim()), old, tol)) return 'stop-color:' + newHex;
            return match;
          });
          if(newStyle !== style) stop.setAttribute('style', newStyle);
        }
      });

      group._svgSource = new XMLSerializer().serializeToString(doc.documentElement);
      if(group._originalId) svgSourceStore.set(group._originalId, group._svgSource);
    } catch(e){
      console.warn('[GSB] Failed to update _svgSource colors:', e);
    }
  }

  // Mark as recolored — export will use SVG track instead of embedPdf
  group._recolored = true;
}

/* Propagate a color change from the primary object to all its copies.
   CRITICAL: must NOT change positions, must NOT show extra toasts,
   must NOT call setActiveObject on siblings.
   Handles three cases:
   1. SVG group siblings → call recolorSvgPaths directly
   2. Rasterized PNG clones of SVG → update _svgSource + swap image element in-place
   3. Raster image siblings → pixel-replace in-place (no remove/add)        */
function propagateRecolorToSiblings(primaryObj, oldHex, newHex){
  const oid = primaryObj._originalId || primaryObj._id;
  const siblings = canvas.getObjects().filter(o =>
    (o._originalId || o._id) === oid && o !== primaryObj && o._mmW
  );
  if(!siblings.length) return;

  const isVector = primaryObj.type === 'group' && primaryObj._svgSource;

  if(isVector){
    // Separate SVG group clones from rasterized image clones
    const groupSibs = siblings.filter(s => s.type === 'group' && s._objects);
    const imageSibs = siblings.filter(s => s.type === 'image');

    // SVG group siblings: recolor their paths directly (no UI side effects)
    groupSibs.forEach(sib => {
      recolorSvgPaths(sib, oldHex, newHex);
    });

    // Rasterized PNG siblings: render the recolored primary once, then swap
    // each sibling's pixel data in-place. No position/scale changes.
    if(imageSibs.length > 0){
      const updatedSvg = primaryObj._svgSource;

      // Render the recolored primary to a data URL at same resolution as clones
      const rasterScale = 2;
      const rW = Math.round(primaryObj.width * (primaryObj.scaleX || 1) * rasterScale);
      const rH = Math.round(primaryObj.height * (primaryObj.scaleY || 1) * rasterScale);
      const tmpCanvas = document.createElement('canvas');
      tmpCanvas.width = rW;
      tmpCanvas.height = rH;
      const tmpFab = new fabric.StaticCanvas(tmpCanvas, {
        width: rW, height: rH, backgroundColor: null, enableRetinaScaling: false,
      });
      primaryObj.clone(clone => {
        clone.set({
          originX: 'center', originY: 'center',
          left: rW / 2, top: rH / 2,
          scaleX: rW / clone.width,
          scaleY: rH / clone.height,
          angle: 0,
        });
        clone.setCoords();
        tmpFab.add(clone);
        tmpFab.renderAll();
        const dataUrl = tmpCanvas.toDataURL('image/png');
        tmpFab.dispose();

        // Swap each sibling's image element — preserve ALL position/scale/angle
        let done = 0;
        imageSibs.forEach(sib => {
          // Save all spatial properties before element swap
          const saved = {
            left: sib.left, top: sib.top,
            scaleX: sib.scaleX, scaleY: sib.scaleY,
            angle: sib.angle, originX: sib.originX, originY: sib.originY,
          };
          sib._svgSource = updatedSvg;
          sib._recolored = true;
          fabric.Image.fromURL(dataUrl, newImg => {
            sib.setElement(newImg.getElement());
            // Restore ALL spatial properties — setElement may change width/height
            sib.set(saved);
            // Recalculate scale for the new pixel dimensions
            sib.scaleX = (sib._mmW * displayPxPerMm) / sib.width;
            sib.scaleY = (sib._mmH * displayPxPerMm) / sib.height;
            sib.dirty = true;
            sib.setCoords();
            done++;
            if(done === imageSibs.length){
              canvas.requestRenderAll();
            }
          }, { crossOrigin: 'anonymous' });
        });
      }, FABRIC_EXTRA_PROPS);
    }
  } else {
    // Primary is raster (image type). Propagate to all siblings.
    // CRITICAL: also update group-type siblings (original SVG group) so their
    // _svgSource and Fabric paths stay in sync — otherwise PDF export uses stale colors.
    // Use tolerance because raster colors may not exactly match SVG colors
    // (rasterization merges similar colors, anti-aliasing shifts values).
    const groupSibs = siblings.filter(s => s.type === 'group' && s._objects);
    groupSibs.forEach(sib => {
      recolorSvgPaths(sib, oldHex, newHex, RASTER_COLOR_TOLERANCE);
    });

    // Raster copies: pixel-replace in-place without remove/add.
    const oldRgb = hexToRgb(oldHex);
    const newRgb = hexToRgb(newHex);
    const tolSq = RASTER_COLOR_TOLERANCE * RASTER_COLOR_TOLERANCE;

    siblings.forEach(sib => {
      if(sib.type !== 'image') return;
      const el = sib.getElement();
      const tmp = document.createElement('canvas');
      tmp.width = el.naturalWidth || el.width;
      tmp.height = el.naturalHeight || el.height;
      const ctx = tmp.getContext('2d');
      ctx.drawImage(el, 0, 0);
      const imgData = ctx.getImageData(0, 0, tmp.width, tmp.height);
      const px = imgData.data;
      for(let i = 0; i < px.length; i += 4){
        if(px[i+3] < 30) continue;
        const dr = px[i] - oldRgb.r, dg = px[i+1] - oldRgb.g, db = px[i+2] - oldRgb.b;
        if(dr*dr + dg*dg + db*db <= tolSq){
          px[i] = newRgb.r; px[i+1] = newRgb.g; px[i+2] = newRgb.b;
        }
      }
      ctx.putImageData(imgData, 0, 0);

      // Swap image element in-place — NO remove/add, NO position changes
      const saved = {
        left: sib.left, top: sib.top,
        scaleX: sib.scaleX, scaleY: sib.scaleY,
        angle: sib.angle, originX: sib.originX, originY: sib.originY,
      };
      // Update _svgSource so PDF export reflects the color change
      // Use tolerance: raster colors may not exactly match SVG source colors
      const sibSvg = getSvgSource(sib);
      if(sibSvg){
        sib._svgSource = recolorSvgSourceString(sibSvg, oldHex, newHex, RASTER_COLOR_TOLERANCE);
        sib._recolored = true;
      }

      fabric.Image.fromURL(tmp.toDataURL('image/png'), newImg => {
        sib.setElement(newImg.getElement());
        sib.set(saved);
        sib.scaleX = (sib._mmW * displayPxPerMm) / sib.width;
        sib.scaleY = (sib._mmH * displayPxPerMm) / sib.height;
        sib.dirty = true;
        sib.setCoords();
      }, { crossOrigin: 'anonymous' });
    });
    // Single render after all siblings processed
    setTimeout(() => canvas.requestRenderAll(), 150);
  }
}

// ---- Make logo monochrome (all colors → single target color) ----
// Works for both SVG groups and raster images. Updates all siblings + _svgSource.
function makeLogoMonochrome(targetHex){
  const obj = getSelectedObj();
  if(!obj) return;
  pushUndo();

  const isVector = obj.type === 'group';
  const origId = obj._originalId || obj._id;

  // Collect ALL objects in this logo group (primary + siblings)
  const allCopies = canvas.getObjects().filter(o =>
    ((o._originalId || o._id) === origId) && o._mmW
  );

  // Unified monochrome: handle each copy based on its OWN type, not the selected object's type.
  // This ensures both group (SVG source) and image (raster copies) are always updated.
  allCopies.forEach(copy => {
    if(copy.type === 'group'){
      // SVG group: recolor fabric paths to target
      const colors = extractSvgColors(copy);
      const colorList = [...colors.keys()].filter(h => h.toLowerCase() !== targetHex.toLowerCase());
      colorList.forEach(oldHex => recolorSvgPaths(copy, oldHex, targetHex));
    } else if(copy.type === 'image'){
      // Raster: pixel-level replacement
      _monoRasterInPlace(copy, targetHex);
    }
    // Comprehensive _svgSource rewrite for PDF export
    const copySvg = getSvgSource(copy);
    if(copySvg){
      copy._svgSource = _makeMonoSvgSource(copySvg, targetHex);
      copy._recolored = true;
    }
  });

  invalidateThumb(origId);
  setTimeout(() => canvas.requestRenderAll(), 150);
  toast(t('colorMadeMono'), 'success', 2000);
  // Re-render color section to show updated single-color swatches
  setTimeout(() => renderSelectedPanel(), 200);
}

// Comprehensive SVG source monochrome conversion.
// Replaces ALL fill, stroke, stop-color values with targetHex,
// regardless of format (hex, rgb, named colors, shorthand).
// Only skips 'none', 'transparent', 'url()', and the target color itself.
/* Na mono-verkleuring: dubbele lagen (outline-laag + content) samenvoegen.
   De outline-laag is een verdikte superset van de content — als alles nu
   dezelfde kleur heeft, is de content-laag overbodig (voorkomt dubbele
   inktlaag in de DTF-export). */
function _flattenMonoLayers(doc){
  try{
    const root = doc.documentElement;
    // 1. Logo-outline: [data-gsb-outline] aanwezig → verwijder de content-broers
    const og = root.querySelector('[data-gsb-outline]');
    if(og && og.parentNode === root){
      [...root.children].forEach(ch => {
        const tag = ch.nodeName.toLowerCase();
        // v2.56.7: clipPath/mask/pattern staan bij pdfToSvg op root-niveau
        // (niet in <defs>). Weggooien maakt de clip-verwijzing van de
        // outline-groep ongeldig → lege clip → alles onzichtbaar.
        if(ch !== og && tag !== 'defs' && tag !== 'metadata' && tag !== 'title' && tag !== 'style' &&
           tag !== 'clippath' && tag !== 'mask' && tag !== 'pattern' && tag !== 'marker' && tag !== 'symbol'){
          root.removeChild(ch);
        }
      });
      return;
    }
    // 2. Tekst-outline: twee paths die op DEZELFDE PLEK liggen met identieke d —
    //    de gestrookte (superset) wint.
    //    v2.56.6 FIX: de "plek" wordt bepaald door de HELE transform-keten tot
    //    aan de root, niet alleen door het transform-attribuut op de <path>
    //    zelf. pdfToSvg zet de positie van elke glyph namelijk op een ouder-<g>
    //    (`<g transform="matrix(1,0,0,1,x,y)"><path d="M0 ..."/></g>`), zodat
    //    twee identieke letters op verschillende posities beide géén eigen
    //    transform hebben. Die werden hierdoor als duplicaat gewist — zichtbaar
    //    als verdwenen letters na "Maak wit"/"Maak zwart" (2e N + 2e T in
    //    INTENTION, 2e E in EVENTS).
    const _trChain = (el) => {
      const parts = [];
      for(let n = el; n && n !== root && n.nodeType === 1; n = n.parentNode){
        const tr = n.getAttribute('transform');
        if(tr) parts.push(tr.replace(/\s+/g,' ').trim());
      }
      return parts.join('|');
    };
    // v2.56.7 FIX: vergelijk alleen ZICHTBARE, tekenende paden. Een pad
    // binnen <defs>/<clipPath>/<mask>/<pattern>/<marker>/<symbol> tekent
    // niets — het definieert een vorm. Illustrator zet per artboard-laag
    // een clip-rechthoek neer, dus twee <clipPath>'s met exact hetzelfde
    // pad zijn eerder regel dan uitzondering. Die werden hier als
    // "duplicaat" gezien en de tweede clipPath bleef LEEG achter — en een
    // lege clipPath clipt ALLES weg: alle content in die groep verdween na
    // "Maak wit"/"Maak zwart" (o.a. het woordmerk van west-aan-zee).
    const NON_RENDER = /^(defs|clippath|mask|pattern|marker|symbol)$/;
    const isRendered = (el) => {
      for(let n = el.parentNode; n && n.nodeType === 1 && n !== root; n = n.parentNode){
        if(NON_RENDER.test(n.nodeName.toLowerCase().replace(/^.*:/, ''))) return false;
      }
      return true;
    };
    const paths = [...root.querySelectorAll('path')].filter(isRendered);
    const places = paths.map(_trChain);
    for(let i = 0; i < paths.length; i++){
      for(let j = i + 1; j < paths.length; j++){
        const a = paths[i], b = paths[j];
        if(!a.parentNode || !b.parentNode) continue;
        if(places[i] !== places[j]) continue;   // andere plek → geen duplicaat
        if(a.getAttribute('d') === b.getAttribute('d') &&
           (a.getAttribute('fill') || '') === (b.getAttribute('fill') || '')){
          const aStroked = a.getAttribute('stroke') && a.getAttribute('stroke') !== 'none';
          const bStroked = b.getAttribute('stroke') && b.getAttribute('stroke') !== 'none';
          // hou de gestrookte (grotere) laag, verwijder de kale duplicaat
          if(aStroked && !bStroked) b.parentNode.removeChild(b);
          else if(bStroked && !aStroked) a.parentNode.removeChild(a);
          else if(aStroked === bStroked) b.parentNode.removeChild(b);
        }
      }
    }
  }catch(e){ console.warn('[GSB] flatten mono layers failed:', e); }
}
window._gsbFlattenMonoLayers = _flattenMonoLayers;

function _makeMonoSvgSource(svgStr, targetHex){
  if(!svgStr) return svgStr;
  svgStr = _ensureExplicitRootFill(svgStr); // v2.57.1 — zie aldaar
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgStr, 'image/svg+xml');
    const parseErr = doc.querySelector('parsererror');
    if(parseErr) return svgStr; // can't parse, return as-is

    const target = targetHex.toLowerCase();
    const isTarget = (val) => {
      if(!val) return true;
      const v = val.trim().toLowerCase();
      if(v === 'none' || v === 'transparent' || v.startsWith('url')) return true;
      // Normalize to hex for comparison
      let hex = null;
      if(v.startsWith('#')){
        hex = v.length===4 ? '#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3] : v;
      } else if(v.startsWith('rgb')){
        const m = v.match(/(\d+)/g);
        if(m && m.length>=3) hex = rgbToHex(+m[0],+m[1],+m[2]);
      }
      return hex === target;
    };

    // Replace fill/stroke attributes on all elements
    doc.querySelectorAll('*').forEach(el=>{
      ['fill','stroke'].forEach(attr=>{
        const val = el.getAttribute(attr);
        if(val && !isTarget(val)){
          el.setAttribute(attr, targetHex);
        }
      });
      // Inline styles
      const style = el.getAttribute('style');
      if(style){
        let changed = false;
        const newStyle = style.replace(/(fill|stroke)\s*:\s*([^;]+)/gi, (match, prop, val)=>{
          if(!isTarget(val.trim())){ changed = true; return prop + ':' + targetHex; }
          return match;
        });
        if(changed) el.setAttribute('style', newStyle);
      }
    });

    // Replace gradient stop-colors
    doc.querySelectorAll('stop').forEach(stop=>{
      const sc = stop.getAttribute('stop-color');
      if(sc && !isTarget(sc)) stop.setAttribute('stop-color', targetHex);
      const style = stop.getAttribute('style');
      if(style){
        const newStyle = style.replace(/stop-color\s*:\s*([^;]+)/gi, (match, val)=>{
          if(!isTarget(val.trim())) return 'stop-color:' + targetHex;
          return match;
        });
        if(newStyle !== style) stop.setAttribute('style', newStyle);
      }
    });

    // Replace colors in <style> blocks (CSS rules)
    doc.querySelectorAll('style').forEach(styleEl=>{
      let css = styleEl.textContent;
      if(!css) return;
      let changed = false;
      css = css.replace(/(fill|stroke|stop-color)\s*:\s*([^;}]+)/gi, (match, prop, val)=>{
        if(!isTarget(val.trim())){ changed = true; return prop + ':' + targetHex; }
        return match;
      });
      if(changed) styleEl.textContent = css;
    });

    _flattenMonoLayers(doc);
    return new XMLSerializer().serializeToString(doc.documentElement);
  } catch(e){
    console.warn('[GSB] _makeMonoSvgSource failed:', e);
    return svgStr;
  }
}

// Helper: replace ALL non-transparent pixels in a raster image with targetHex.
// Modifies the image element in-place (no remove/add).
function _monoRasterInPlace(obj, targetHex){
  if(obj.type !== 'image') return;
  const el = obj.getElement();
  const tmp = document.createElement('canvas');
  tmp.width = el.naturalWidth || el.width;
  tmp.height = el.naturalHeight || el.height;
  const ctx = tmp.getContext('2d');
  ctx.drawImage(el, 0, 0);
  const imgData = ctx.getImageData(0, 0, tmp.width, tmp.height);
  const px = imgData.data;
  const rgb = hexToRgb(targetHex);

  for(let i = 0; i < px.length; i += 4){
    if(px[i+3] < 30) continue; // keep transparent pixels
    px[i] = rgb.r; px[i+1] = rgb.g; px[i+2] = rgb.b;
  }
  ctx.putImageData(imgData, 0, 0);

  const saved = {
    left: obj.left, top: obj.top, scaleX: obj.scaleX, scaleY: obj.scaleY,
    angle: obj.angle, originX: obj.originX, originY: obj.originY,
  };
  fabric.Image.fromURL(tmp.toDataURL('image/png'), newImg => {
    obj.setElement(newImg.getElement());
    obj.set(saved);
    obj.scaleX = (obj._mmW * displayPxPerMm) / obj.width;
    obj.scaleY = (obj._mmH * displayPxPerMm) / obj.height;
    obj.dirty = true;
    obj.setCoords();
  }, { crossOrigin: 'anonymous' });
}

// Helper: extract all unique hex colors from an SVG source string.
function _extractColorsFromSvgSource(svgStr){
  const colors = new Set();
  if(!svgStr) return colors;
  const hexRe = /#([0-9a-fA-F]{3,8})\b/g;
  let m;
  while((m = hexRe.exec(svgStr)) !== null){
    let h = m[1].toLowerCase();
    if(h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    if(h.length === 6) colors.add('#' + h);
  }
  // Also match rgb() in inline styles
  const rgbRe = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/g;
  while((m = rgbRe.exec(svgStr)) !== null){
    colors.add(rgbToHex(parseInt(m[1]), parseInt(m[2]), parseInt(m[3])));
  }
  return colors;
}

// ---- Raster color detection & replacement ----
const RASTER_COLOR_TOLERANCE = 60; // Euclidean RGB distance for recolor matching

// Extract dominant colors from a raster fabric.Image.
// Two-pass clustering: first collect rough clusters, then merge small ones
// into the nearest large cluster. Skips near-white (anti-alias/bg) pixels.
// Returns a Map of hex → pixel count, max 6 representative colors.
function extractRasterColors(obj){
  const result = new Map();
  if(!obj || obj.type !== 'image') return result;
  const el = obj.getElement();
  const tmp = document.createElement('canvas');
  const w = el.naturalWidth || el.width || 1;
  const h = el.naturalHeight || el.height || 1;
  const maxPixels = 200000;
  const stride = Math.max(1, Math.round(Math.sqrt((w*h)/maxPixels)));
  tmp.width = w; tmp.height = h;
  const ctx = tmp.getContext('2d');
  ctx.drawImage(el, 0, 0);
  const data = ctx.getImageData(0, 0, w, h).data;

  // Pass 1: collect clusters with generous tolerance
  const CLUSTER_TOL = 80;
  const tolSq = CLUSTER_TOL * CLUSTER_TOL;
  const clusters = []; // [{r,g,b,count,sumR,sumG,sumB}]
  let whiteCount = 0;  // track near-white pixels separately
  let totalSampled = 0;

  for(let y = 0; y < h; y += stride){
    for(let x = 0; x < w; x += stride){
      const i = (y * w + x) * 4;
      if(data[i+3] < 30) continue; // skip transparent
      totalSampled++;
      const pr = data[i], pg = data[i+1], pb = data[i+2];
      // Count near-white pixels but don't skip — add as cluster if dominant
      if(pr > 240 && pg > 240 && pb > 240){ whiteCount++; continue; }

      // Find closest existing cluster
      let bestIdx = -1, bestDist = Infinity;
      for(let c = 0; c < clusters.length; c++){
        const cl = clusters[c];
        const dr = pr-cl.r, dg = pg-cl.g, db = pb-cl.b;
        const dist = dr*dr + dg*dg + db*db;
        if(dist < bestDist){ bestDist = dist; bestIdx = c; }
      }
      if(bestIdx >= 0 && bestDist <= tolSq){
        const cl = clusters[bestIdx];
        cl.sumR += pr; cl.sumG += pg; cl.sumB += pb;
        cl.count++;
        // Update center to running average for better clustering
        cl.r = Math.round(cl.sumR / cl.count);
        cl.g = Math.round(cl.sumG / cl.count);
        cl.b = Math.round(cl.sumB / cl.count);
      } else {
        clusters.push({r:pr, g:pg, b:pb, count:1, sumR:pr, sumG:pg, sumB:pb});
      }
    }
  }

  // If white pixels are significant (>10% of non-transparent), include as cluster
  if(whiteCount > totalSampled * 0.10){
    clusters.push({r:255, g:255, b:255, count:whiteCount, sumR:255*whiteCount, sumG:255*whiteCount, sumB:255*whiteCount});
  }

  // Pass 2: merge small clusters into nearest large one
  clusters.sort((a,b) => b.count - a.count);
  const totalPixels = clusters.reduce((s,c) => s + c.count, 0);
  const minSize = totalPixels * 0.02; // clusters under 2% get merged
  const merged = [];

  for(const cl of clusters){
    if(cl.count >= minSize || merged.length === 0){
      merged.push(cl);
    } else {
      // Find nearest merged cluster
      let bestIdx = 0, bestDist = Infinity;
      for(let m = 0; m < merged.length; m++){
        const mc = merged[m];
        const dr = cl.r-mc.r, dg = cl.g-mc.g, db = cl.b-mc.b;
        const dist = dr*dr + dg*dg + db*db;
        if(dist < bestDist){ bestDist = dist; bestIdx = m; }
      }
      merged[bestIdx].count += cl.count;
    }
  }

  // Pass 3: merge remaining clusters that are close to each other.
  // This catches shadow/highlight variants of the same base color
  // (e.g. dark-red and mid-red) while keeping truly distinct colors apart.
  const MERGE_DIST_SQ = 120 * 120; // generous for shade variants
  merged.sort((a,b) => b.count - a.count);
  const final = [];
  for(const cl of merged){
    let absorbed = false;
    for(const fc of final){
      const dr = cl.r-fc.r, dg = cl.g-fc.g, db = cl.b-fc.b;
      if(dr*dr + dg*dg + db*db <= MERGE_DIST_SQ){
        fc.count += cl.count; // absorb into dominant cluster (keep its color)
        absorbed = true;
        break;
      }
    }
    if(!absorbed) final.push(cl);
  }

  // Also skip near-black if there's a dominant color (likely shadow/outline)
  const hasColor = final.some(c => (c.r > 40 || c.g > 40 || c.b > 40));
  const filtered = hasColor
    ? final.filter(c => !(c.r < 25 && c.g < 25 && c.b < 25) || c.count > totalPixels * 0.15)
    : final;

  // Return max 4 colors
  filtered.sort((a,b) => b.count - a.count);
  filtered.slice(0, 4).forEach(cl => {
    result.set(rgbToHex(cl.r, cl.g, cl.b), cl.count);
  });
  return result;
}

// Replace all pixels within TOLERANCE of oldColor with exactly newColor.
// Single-pass: every matching pixel becomes the exact same new color.
function recolorRaster(obj, oldHex, newHex){
  if(!obj || obj.type !== 'image') return;
  const oldRgb = hexToRgb(oldHex);
  const newRgb = hexToRgb(newHex);
  const tol = RASTER_COLOR_TOLERANCE;
  const tolSq = tol * tol;
  const el = obj.getElement();
  const tmp = document.createElement('canvas');
  tmp.width = el.naturalWidth || el.width;
  tmp.height = el.naturalHeight || el.height;
  const ctx = tmp.getContext('2d');
  ctx.drawImage(el, 0, 0);
  const imgData = ctx.getImageData(0, 0, tmp.width, tmp.height);
  const px = imgData.data;
  for(let i = 0; i < px.length; i += 4){
    if(px[i+3] < 30) continue;
    const dr = px[i] - oldRgb.r;
    const dg = px[i+1] - oldRgb.g;
    const db = px[i+2] - oldRgb.b;
    if(dr*dr + dg*dg + db*db <= tolSq){
      px[i]   = newRgb.r;
      px[i+1] = newRgb.g;
      px[i+2] = newRgb.b;
    }
  }
  ctx.putImageData(imgData, 0, 0);
  fabric.Image.fromURL(tmp.toDataURL('image/png'), newImg=>{
    newImg.set({
      left: obj.left, top: obj.top, angle: obj.angle, flipX: obj.flipX, flipY: obj.flipY,
      scaleX: obj.scaleX, scaleY: obj.scaleY,
      originX: obj.originX, originY: obj.originY,
    });
    newImg._id = obj._id;
    newImg._originalId = obj._originalId;
    newImg._name = obj._name;
    newImg._naturalW = tmp.width;
    newImg._naturalH = tmp.height;
    newImg._mmW = obj._mmW;
    newImg._mmH = obj._mmH;
    newImg._mmLeft = obj._mmLeft;
    newImg._mmTop = obj._mmTop;
    newImg._vectorOrigin = obj._vectorOrigin;
    if(obj._embeddedRasterW) newImg._embeddedRasterW = obj._embeddedRasterW;
    if(obj._embeddedRasterH) newImg._embeddedRasterH = obj._embeddedRasterH;
    if(obj._pdfPageW) newImg._pdfPageW = obj._pdfPageW;
    if(obj._pdfPageH) newImg._pdfPageH = obj._pdfPageH;
    if(obj._isFillTile) newImg._isFillTile = obj._isFillTile; if(obj._userGroup) newImg._userGroup = obj._userGroup;

    // Update _svgSource with the new color so PDF export reflects the change
    // Use tolerance: raster-extracted colors may not exactly match SVG source hex values
    const objSvg = getSvgSource(obj);
    if(objSvg){
      newImg._svgSource = recolorSvgSourceString(objSvg, oldHex, newHex, RASTER_COLOR_TOLERANCE);
      newImg._recolored = true;
    }

    attachObjListeners(newImg);
    // Suppress panel rebuild so the color picker stays open
    _suppressPanelRebuild = true;
    canvas.remove(obj);
    canvas.add(newImg);
    canvas.setActiveObject(newImg);
    canvas.requestRenderAll();
    _suppressPanelRebuild = false;
    state.selectedId = newImg._id;
    renderItemList();
    toast(t('colorChanged'), 'success', 2000);
  });
}

/* =========================================================
   SELECTION / SELECTED PANEL
   ========================================================= */
let _suppressPanelRebuild = false;
canvas.on('selection:created', e=>{ if(e.e && _expandToGroups()) return; _styleGroupSelection(); state.selectedId = e.selected[0]?._id; updateBgRemoveBtn(); updateFillBtn(); if(!_suppressPanelRebuild) renderSelectedPanel(); renderItemList(); });
canvas.on('selection:updated', e=>{ if(e.e && _expandToGroups()) return; _styleGroupSelection(); state.selectedId = e.selected[0]?._id; updateBgRemoveBtn(); updateFillBtn(); if(!_suppressPanelRebuild) renderSelectedPanel(); renderItemList(); });
canvas.on('selection:cleared', ()=>{ state.selectedId = null; updateBgRemoveBtn(); updateFillBtn(); renderSelectedPanel(); renderItemList(); });

function getSelectedObj(){ return canvas.getActiveObject(); }

function renderSelectedPanel(){
  const panel = document.getElementById('selectedPanel');
  const section = document.getElementById('selectedSection');
  const obj = getSelectedObj();

  // Check for multi-select
  if(obj && obj.type === 'activeSelection'){
    const count = obj._objects?.length || 0;
    const isGroup = !!_selectionGroupId(obj._objects || []);
    const hasGrouped = (obj._objects || []).some(o => o._userGroup);
    panel.innerHTML = `
      <div style="padding:12px;background:var(--bg-light);border-radius:8px;text-align:center;margin-bottom:12px">
        <p style="margin:0;font-size:0.9rem;color:var(--text);font-weight:700">${isGroup ? t('groupOf', count) : count + ' ' + t('selectMultiple')}</p>
        ${isGroup ? `<p style="margin:4px 0 0;font-size:.72rem;color:var(--muted)">${t('groupHint')}</p>` : ''}
      </div>
      <div class="toolbar" style="margin-bottom:8px">
        ${isGroup ? '' : `<button class="tool-btn group-btn" data-act="multi-group" style="flex:1" title="Ctrl+G">${_GROUP_ICON}${t('groupLogos')}</button>`}
        ${hasGrouped ? `<button class="tool-btn group-btn" data-act="multi-ungroup" style="flex:1" title="Ctrl+Shift+G">${_UNGROUP_ICON}${t('ungroupLogos')}</button>` : ''}
      </div>
      <div class="toolbar" style="margin-bottom:8px">
        <button class="tool-btn" data-act="multi-rot" style="flex:1">${t('rotateMultiple')}</button>
        <button class="tool-btn" data-act="multi-dup" style="flex:1">${t('duplicateMultiple')}</button>
        <button class="tool-btn" data-act="multi-del" style="flex:1;background:#fee2e2;color:#dc2626">${t('deleteMultiple')}</button>
      </div>
      <div class="panel-group" style="margin-bottom:8px">
        <div class="panel-group-title">${t('alignLabel')}</div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px;margin-bottom:4px">
          <button class="tool-btn align-icon-btn" data-act="align-left" title="${t('alignLeft')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="1" width="1.5" height="14" fill="currentColor"/><rect x="4" y="3" width="10" height="4" rx=".5" fill="currentColor" opacity=".5"/><rect x="4" y="9" width="6" height="4" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="align-center-h" title="${t('alignCenterH')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="7.25" y="1" width="1.5" height="14" fill="currentColor"/><rect x="2" y="3" width="12" height="4" rx=".5" fill="currentColor" opacity=".5"/><rect x="4" y="9" width="8" height="4" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="align-right" title="${t('alignRight')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="13.5" y="1" width="1.5" height="14" fill="currentColor"/><rect x="2" y="3" width="10" height="4" rx=".5" fill="currentColor" opacity=".5"/><rect x="6" y="9" width="6" height="4" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="distribute-h" title="${t('distributeH')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="1" width="1" height="14" fill="currentColor" opacity=".4"/><rect x="14" y="1" width="1" height="14" fill="currentColor" opacity=".4"/><rect x="3.5" y="4" width="3" height="8" rx=".5" fill="currentColor" opacity=".5"/><rect x="9.5" y="4" width="3" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:3px">
          <button class="tool-btn align-icon-btn" data-act="align-top" title="${t('alignTop')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="1" width="14" height="1.5" fill="currentColor"/><rect x="3" y="4" width="4" height="10" rx=".5" fill="currentColor" opacity=".5"/><rect x="9" y="4" width="4" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="align-center-v" title="${t('alignCenterV')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="7.25" width="14" height="1.5" fill="currentColor"/><rect x="3" y="2" width="4" height="12" rx=".5" fill="currentColor" opacity=".5"/><rect x="9" y="4" width="4" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="align-bottom" title="${t('alignBottom')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="13.5" width="14" height="1.5" fill="currentColor"/><rect x="3" y="3" width="4" height="10" rx=".5" fill="currentColor" opacity=".5"/><rect x="9" y="7" width="4" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="distribute-v" title="${t('distributeV')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="1" y="1" width="14" height="1" fill="currentColor" opacity=".4"/><rect x="1" y="14" width="14" height="1" fill="currentColor" opacity=".4"/><rect x="4" y="3.5" width="8" height="3" rx=".5" fill="currentColor" opacity=".5"/><rect x="4" y="9.5" width="8" height="3" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        </div>
      </div>
      <div class="panel-group" style="margin-bottom:8px">
        <div class="panel-group-title">${t('alignCanvasLabel')}</div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-bottom:4px">
          <button class="tool-btn align-icon-btn" data-act="canvas-align-left" title="${t('alignLeft')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="1" width="1.5" height="14" fill="currentColor"/><rect x="4" y="5" width="8" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="canvas-align-center-h" title="${t('alignCenterH')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="7.25" y="1" width="1.5" height="14" fill="currentColor"/><rect x="4" y="5" width="8" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="canvas-align-right" title="${t('alignRight')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="13.5" y="1" width="1.5" height="14" fill="currentColor"/><rect x="4" y="5" width="8" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px">
          <button class="tool-btn align-icon-btn" data-act="canvas-align-top" title="${t('alignTop')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="1" width="14" height="1.5" fill="currentColor"/><rect x="5" y="4" width="6" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="canvas-align-center-v" title="${t('alignCenterV')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="7.25" width="14" height="1.5" fill="currentColor"/><rect x="5" y="4" width="6" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
          <button class="tool-btn align-icon-btn" data-act="canvas-align-bottom" title="${t('alignBottom')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="13.5" width="14" height="1.5" fill="currentColor"/><rect x="5" y="4" width="6" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        </div>
      </div>
    `;
    // Wire up ALL buttons with data-act in the multi-select panel
    panel.querySelectorAll('[data-act]').forEach(b=>{
      b.onclick = ()=>actOnSelected(b.dataset.act);
    });
    if(section) section.classList.add('highlight');
    return;
  }

  if(!obj || !obj._mmW){
    panel.innerHTML = `<p class="empty">${t('selectEmpty')}</p>`;
    if(section) section.classList.remove('highlight');
    return;
  }
  // Flash gradient border on selection
  if(section){
    section.classList.remove('highlight');
    void section.offsetWidth;
    section.classList.add('highlight');
  }
  const isVector = !!(obj.type === 'group' && obj._svgSource);
  const hasEmbeddedRaster = !!(isVector && obj._embeddedRasterW);
  const isPureVector = isVector && !hasEmbeddedRaster;
  const dpi = dpiStatus(calcEffectiveDpi(obj));
  const unit = state.unit;
  // Show VISUAL dimensions — at 90°/270° these are swapped vs logical _mmW/_mmH.
  // The user sees a visually wide/tall logo and expects breedte/hoogte to match.
  const dispW = visMmW(obj);
  const dispH = visMmH(obj);
  const w = unit==='mm' ? dispW.toFixed(1) : (dispW/10).toFixed(2);
  const h = unit==='mm' ? dispH.toFixed(1) : (dispH/10).toFixed(2);
  const curAngle = Math.round(((obj.angle||0)%360+360)%360);
  const isRaster = (obj.type === 'image') && !obj._vectorOrigin;
  const thrVal = document.getElementById('bgThreshold')?.value || 240;

  panel.innerHTML = `
    ${(obj.type === 'image' || obj.type === 'group') ? `
    <!-- ── Logo bewerken (prominent) ── -->
    <button data-act="edit-logo" style="width:100%;padding:10px 16px;margin-bottom:12px;border:none;border-radius:10px;background:linear-gradient(135deg,#F97316,#EA580C);color:#fff;font-size:.88rem;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;transition:filter .15s;box-shadow:0 2px 8px rgba(249,115,22,.25)" onmouseover="this.style.filter='brightness(1.1)'" onmouseout="this.style.filter=''">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
      ${obj._textParams ? t('editText') : t('editLogo')}
    </button>` : ''}

    <!-- ── TRANSFORM group ── -->
    <div class="panel-group">
      <div class="panel-group-title">${t('sectionTransform')}</div>

      <div class="panel-row-label">${t('logoSize')}</div>
      <div class="size-row" style="margin-bottom:10px">
        <div class="field">
          <label>${t('width')} (${unit})</label>
          <input type="number" step="0.1" id="inpW" value="${w}">
        </div>
        <button type="button" class="ratio-lock${_ratioLocked?' active':''}" id="ratioLockBtn" title="${_ratioLocked?t('ratioLock'):t('ratioUnlock')}" aria-label="${t('ratioLock')}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            ${_ratioLocked?'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>':'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M17 11V7a5 5 0 0 0-10 0"></path>'}
          </svg>
        </button>
        <div class="field">
          <label>${t('height')} (${unit})</label>
          <input type="number" step="0.1" id="inpH" value="${h}">
        </div>
      </div>

      ${state.manualMode ? `
      <div class="panel-row-label">${t('rotation')}</div>
      <div class="field" style="margin-bottom:0">
        <div class="rot-slider-head">
          <label style="margin:0">${t('rotation')}</label>
          <div class="rot-val" id="rotVal">${curAngle}°</div>
        </div>
        <input type="range" min="0" max="360" step="1" value="${curAngle}" id="rotSlider" class="rot-slider">
        <div class="rot-chips" id="rotChips">
          <button data-rot="0">0°</button>
          <button data-rot="90">90°</button>
          <button data-rot="180">180°</button>
          <button data-rot="270">270°</button>
        </div>
      </div>` : ''}
    </div>

    <!-- ── ALIGN TO SHEET group ── -->
    <div class="panel-group">
      <div class="panel-group-title">${t('alignCanvasLabel')}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px;margin-bottom:4px">
        <button class="tool-btn align-icon-btn" data-act="canvas-align-left" title="${t('alignLeft')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="1" width="1.5" height="14" fill="currentColor"/><rect x="4" y="5" width="8" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        <button class="tool-btn align-icon-btn" data-act="canvas-align-center-h" title="${t('alignCenterH')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="7.25" y="1" width="1.5" height="14" fill="currentColor"/><rect x="4" y="5" width="8" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        <button class="tool-btn align-icon-btn" data-act="canvas-align-right" title="${t('alignRight')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="13.5" y="1" width="1.5" height="14" fill="currentColor"/><rect x="4" y="5" width="8" height="6" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3px">
        <button class="tool-btn align-icon-btn" data-act="canvas-align-top" title="${t('alignTop')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="1" width="14" height="1.5" fill="currentColor"/><rect x="5" y="4" width="6" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        <button class="tool-btn align-icon-btn" data-act="canvas-align-center-v" title="${t('alignCenterV')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="7.25" width="14" height="1.5" fill="currentColor"/><rect x="5" y="4" width="6" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
        <button class="tool-btn align-icon-btn" data-act="canvas-align-bottom" title="${t('alignBottom')}"><svg viewBox="0 0 16 16" width="14" height="14"><rect x="0" y="0" width="16" height="16" fill="currentColor" opacity=".07" rx="1"/><rect x="1" y="13.5" width="14" height="1.5" fill="currentColor"/><rect x="5" y="4" width="6" height="8" rx=".5" fill="currentColor" opacity=".5"/></svg></button>
      </div>
    </div>

    <div id="colorSection" style="display:none"></div>

    <!-- ── INFO group ── -->
    <div class="panel-group">
      <div class="panel-group-title">${t('sectionInfo')}</div>

      <div class="panel-row-label">${isPureVector ? t('quality') : t('dpiAt')}</div>
      <div class="field" style="margin-bottom:0">
        <div><span class="dpi-pill ${dpi.cls}">${dpi.label}</span></div>
        ${hasEmbeddedRaster ? `<p class="dpi-hint">${t('embeddedRasterHint')}</p>` : ''}
        ${!isVector ? `<p class="dpi-hint">${t('dpiHint')}</p>` : ''}
      </div>
    </div>
  `;

  /* ── Wiring ── */
  panel.querySelectorAll('[data-act]').forEach(b=>{
    b.onclick = ()=>actOnSelected(b.dataset.act);
  });
  document.getElementById('inpW').onchange = e=>setSizeMm('w', parseFloat(e.target.value));
  document.getElementById('inpH').onchange = e=>setSizeMm('h', parseFloat(e.target.value));

  // Ratio lock button
  const lockBtn = document.getElementById('ratioLockBtn');
  if(lockBtn){
    lockBtn.classList.toggle('active', _ratioLocked);
    lockBtn.onclick = ()=>{
      _ratioLocked = !_ratioLocked;
      lockBtn.classList.toggle('active', _ratioLocked);
      lockBtn.title = _ratioLocked ? t('ratioLock') : t('ratioUnlock');
      // Update lock icon: locked vs unlocked
      lockBtn.innerHTML = _ratioLocked
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M17 11V7a5 5 0 0 0-10 0"></path></svg>';
      // Also toggle Fabric's interactive scaling lock on current object
      const cur = getSelectedObj();
      if(cur){
        cur.lockUniScaling = _ratioLocked;
        canvas.requestRenderAll();
      }
    };
  }

  // Bg remove (raster only)
  const bgBtn = document.getElementById('bgRemoveBtn');
  const bgThr = document.getElementById('bgThreshold');
  const thrValEl = document.getElementById('thrVal');
  if(bgBtn && bgThr){
    bgThr.oninput = e=>{ if(thrValEl) thrValEl.textContent = e.target.value; };
    bgBtn.onclick = ()=>{
      const curr = getSelectedObj();
      if(!curr || curr.type !== 'image') return;
      removeWhiteBg(curr, parseInt(bgThr.value, 10));
    };
  }

  // Colors
  buildColorEditor(obj, isVector);

  // Rotation slider — only wired in manual mode
  const slider = document.getElementById('rotSlider');
  const valEl  = document.getElementById('rotVal');
  const chips  = panel.querySelectorAll('#rotChips button');
  if(!slider || !valEl) return;
  let rotTimer = null;
  const markActiveChip = (a)=>{
    chips.forEach(b=>b.classList.toggle('active', parseInt(b.dataset.rot,10) === a));
  };
  const applyRot = (a, immediate)=>{
    a = ((Math.round(a)%360)+360)%360;
    valEl.textContent = a + '°';
    slider.value = a;
    obj.rotate(a);
    canvas.requestRenderAll();
    markActiveChip(a);
    clearTimeout(rotTimer);
    if(immediate){
      syncMmFromPx(obj); clampObjToSheet(obj);
    } else {
      rotTimer = setTimeout(()=>{ syncMmFromPx(obj); clampObjToSheet(obj); }, 150);
    }
  };
  markActiveChip(curAngle);
  slider.addEventListener('input', e=> applyRot(parseInt(e.target.value, 10), false));
  slider.addEventListener('change', e=> applyRot(parseInt(e.target.value, 10), true));
  chips.forEach(b=>{
    b.onclick = ()=> applyRot(parseInt(b.dataset.rot,10), true);
  });
}

/* ---- Color editor injected into selected panel ---- */
function buildColorEditor(obj, isVector){
  const section = document.getElementById('colorSection');
  if(!section) return;

  // Gradient files (AI/PDF with gradients): disable recolor — show hint in color section
  if(obj._hasGradients){
    section.innerHTML = `<p class="color-hint" style="color:#b45309">Dit bestand bevat kleurverlopen (gradients). Kleuren in dit bestand kunnen daarom niet aangepast worden. Upload een versie zonder gradient of als SVG voor volledige bewerking.</p>`;
    return;
  }

  if(isVector){
    // SVG: extract colors and show swatches
    const colors = extractSvgColors(obj);
    if(!colors.size){
      section.innerHTML = `<p class="color-hint">${t('colorNoColors')}</p>`;
      return;
    }
    const sorted = [...colors.entries()].sort((a,b)=>b[1]-a[1]);
    let html = `<p class="color-hint">${t('colorClickToChange')}</p><div class="color-swatches">`;
    sorted.forEach(([hex])=>{
      html += `<div class="color-swatch" data-hex="${hex}" style="background:${hex}" title="${hex}"></div>`;
    });
    html += `</div>`;
    // Quick-action monochrome buttons
    html += `<div class="mono-btns" style="display:flex;gap:6px;margin:8px 0">`;
    html += `<button class="mono-btn mono-white" title="${t('colorMakeWhite')}" style="flex:1;padding:6px 0;border:1px solid #ccc;border-radius:6px;cursor:pointer;font-size:.8rem;background:#fff;color:#333">${t('colorMakeWhite')}</button>`;
    html += `<button class="mono-btn mono-black" title="${t('colorMakeBlack')}" style="flex:1;padding:6px 0;border:1px solid #333;border-radius:6px;cursor:pointer;font-size:.8rem;background:#222;color:#fff">${t('colorMakeBlack')}</button>`;
    html += `</div>`;
    html += `<div id="colorEditArea"></div>`;
    section.innerHTML = html;

    // Wire up monochrome buttons
    section.querySelector('.mono-white')?.addEventListener('click', ()=> makeLogoMonochrome('#ffffff'));
    section.querySelector('.mono-black')?.addEventListener('click', ()=> makeLogoMonochrome('#000000'));

    section.querySelectorAll('.color-swatch').forEach(sw=>{
      sw.onclick = ()=>{
        section.querySelectorAll('.color-swatch').forEach(s=>s.classList.remove('active'));
        sw.classList.add('active');
        showColorPicker(sw.dataset.hex, (newHex)=>{
          pushUndo();
          const oldHex = sw.dataset.hex;
          recolorSvgPaths(obj, oldHex, newHex);
          propagateRecolorToSiblings(obj, oldHex, newHex);
          invalidateThumb(obj._originalId || obj._id);
          sw.style.background = newHex;
          sw.dataset.hex = newHex;
          toast(t('colorChanged'), 'success', 2000);
        });
      };
    });
  } else {
    // Raster: detect dominant colors and allow replacement (same UX as SVG)
    const colors = extractRasterColors(obj);
    if(!colors.size){
      section.innerHTML = `<p class="color-hint">${t('colorNoColors')}</p>`;
      return;
    }
    const sorted = [...colors.entries()].sort((a,b)=>b[1]-a[1]);
    let html = `<p class="color-hint">${t('colorClickToChange')}</p><div class="color-swatches">`;
    sorted.forEach(([hex])=>{
      html += `<div class="color-swatch" data-hex="${hex}" style="background:${hex}" title="${hex}"></div>`;
    });
    html += `</div>`;
    // Quick-action monochrome buttons
    html += `<div class="mono-btns" style="display:flex;gap:6px;margin:8px 0">`;
    html += `<button class="mono-btn mono-white" title="${t('colorMakeWhite')}" style="flex:1;padding:6px 0;border:1px solid #ccc;border-radius:6px;cursor:pointer;font-size:.8rem;background:#fff;color:#333">${t('colorMakeWhite')}</button>`;
    html += `<button class="mono-btn mono-black" title="${t('colorMakeBlack')}" style="flex:1;padding:6px 0;border:1px solid #333;border-radius:6px;cursor:pointer;font-size:.8rem;background:#222;color:#fff">${t('colorMakeBlack')}</button>`;
    html += `</div>`;
    html += `<div id="colorEditArea"></div>`;
    section.innerHTML = html;

    // Wire up monochrome buttons
    section.querySelector('.mono-white')?.addEventListener('click', ()=> makeLogoMonochrome('#ffffff'));
    section.querySelector('.mono-black')?.addEventListener('click', ()=> makeLogoMonochrome('#000000'));

    section.querySelectorAll('.color-swatch').forEach(sw=>{
      sw.onclick = ()=>{
        section.querySelectorAll('.color-swatch').forEach(s=>s.classList.remove('active'));
        sw.classList.add('active');
        showColorPicker(sw.dataset.hex, (newHex)=>{
          pushUndo();
          const oldHex = sw.dataset.hex;
          // Use getSelectedObj() — the fabric object changes after pixel replacement
          const current = getSelectedObj();
          if(current){
            recolorRaster(current, oldHex, newHex);
            // Wait a tick for recolorRaster to finish replacing the object,
            // then propagate to siblings using the new object reference
            setTimeout(()=>{
              const updated = getSelectedObj();
              if(updated) propagateRecolorToSiblings(updated, oldHex, newHex);
            }, 100);
            invalidateThumb(current._originalId || current._id);
          }
          sw.style.background = newHex;
          sw.dataset.hex = newHex;
        });
      };
    });
  }
}

// Internal state for the active color picker
let _pickerMode = 'hex'; // 'hex' | 'rgb' | 'cmyk'
let _pickerHex = '#000000';
let _pickerCallback = null;

function getCurrentPickerHex(){ return _pickerHex; }

function showColorPicker(initialHex, onChange, rasterMode){
  _pickerHex = initialHex || '#000000';
  _pickerCallback = onChange || null;
  const area = document.getElementById('colorEditArea');
  if(!area) return;
  renderPickerUI(area, rasterMode);
}

function renderPickerUI(area, rasterMode){
  const rgb = hexToRgb(_pickerHex);
  const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

  let html = `
    <div class="color-picker-row">
      <input type="color" id="cpNative" value="${_pickerHex}">
      <span style="font-size:.78rem;font-weight:600;color:var(--text)">${_pickerHex}</span>
    </div>
    <div class="color-mode-tabs">
      <button data-mode="hex" class="${_pickerMode==='hex'?'active':''}">HEX</button>
      <button data-mode="rgb" class="${_pickerMode==='rgb'?'active':''}">RGB</button>
      <button data-mode="cmyk" class="${_pickerMode==='cmyk'?'active':''}">CMYK</button>
    </div>`;

  if(_pickerMode === 'hex'){
    html += `<div class="color-input-group"><label>#</label><input class="hex-input" id="cpHex" value="${_pickerHex.replace('#','')}" maxlength="6"></div>`;
  } else if(_pickerMode === 'rgb'){
    html += `<div class="color-input-group">
      <label>R</label><input type="number" id="cpR" min="0" max="255" value="${rgb.r}">
      <label>G</label><input type="number" id="cpG" min="0" max="255" value="${rgb.g}">
      <label>B</label><input type="number" id="cpB" min="0" max="255" value="${rgb.b}">
    </div>`;
  } else {
    html += `<div class="color-input-group">
      <label>C</label><input type="number" id="cpC" min="0" max="100" value="${cmyk.c}">
      <label>M</label><input type="number" id="cpM" min="0" max="100" value="${cmyk.m}">
      <label>Y</label><input type="number" id="cpY" min="0" max="100" value="${cmyk.y}">
      <label>K</label><input type="number" id="cpK" min="0" max="100" value="${cmyk.k}">
    </div>`;
  }

  html += `<button class="color-apply-btn" id="cpApply" style="width:100%;margin-top:8px;padding:8px 14px;font-size:.85rem">${t('colorApply')}</button>`;

  area.innerHTML = html;

  // Mode tabs
  area.querySelectorAll('.color-mode-tabs button').forEach(b=>{
    b.onclick = ()=>{ _pickerMode = b.dataset.mode; renderPickerUI(area, rasterMode); };
  });

  // Native color input — update on 'change' (picker closed) to avoid
  // re-rendering the DOM while the picker is still open.
  const native = document.getElementById('cpNative');
  if(native){
    native.oninput = e=>{ _pickerHex = e.target.value; };
    native.onchange = e=>{ _pickerHex = e.target.value; renderPickerUI(area, rasterMode); };
  }

  // HEX input
  const hexIn = document.getElementById('cpHex');
  if(hexIn) hexIn.onchange = e=>{
    let v = e.target.value.replace(/[^0-9a-fA-F]/g,'');
    if(v.length===6){ _pickerHex = '#'+v.toLowerCase(); renderPickerUI(area, rasterMode); }
  };

  // RGB inputs — update _pickerHex + color preview, but do NOT re-render
  // the picker DOM. Re-rendering destroys input fields mid-edit and causes
  // roundtrip conversion errors (RGB→hex→RGB loses precision).
  ['R','G','B'].forEach(ch=>{
    const el = document.getElementById('cp'+ch);
    if(el) el.onchange = ()=>{
      const r = parseInt(document.getElementById('cpR')?.value||0);
      const g = parseInt(document.getElementById('cpG')?.value||0);
      const b = parseInt(document.getElementById('cpB')?.value||0);
      _pickerHex = rgbToHex(r,g,b);
      const native = document.getElementById('cpNative');
      if(native) native.value = _pickerHex;
    };
  });

  // CMYK inputs — same approach: update hex + preview only, don't re-render.
  // CMYK↔RGB conversion is lossy, so re-rendering would overwrite user's
  // carefully entered values with rounded approximations.
  ['C','M','Y','K'].forEach(ch=>{
    const el = document.getElementById('cp'+ch);
    if(el) el.onchange = ()=>{
      const c = parseInt(document.getElementById('cpC')?.value||0);
      const m = parseInt(document.getElementById('cpM')?.value||0);
      const y = parseInt(document.getElementById('cpY')?.value||0);
      const k = parseInt(document.getElementById('cpK')?.value||0);
      const rgb = cmykToRgb(c,m,y,k);
      _pickerHex = rgbToHex(rgb.r, rgb.g, rgb.b);
      const native = document.getElementById('cpNative');
      if(native) native.value = _pickerHex;
    };
  });

  // Apply button (SVG mode only)
  const applyBtn = document.getElementById('cpApply');
  if(applyBtn && _pickerCallback){
    applyBtn.onclick = ()=>{ _pickerCallback(_pickerHex); };
  }
}

let _ratioLocked = true; // aspect ratio lock — default ON

/* Draait een logo 90° als het visueel te breed is voor het vel, maar gedraaid
   wel past. Houdt positie binnen het vel. Geeft true terug als er gedraaid is. */
function _autoRotateToFit(o){
  const sw = state.sheet.w, sh = state.sheet.h;
  const isDTF = !!SHEET_FORMATS[state.sheetFormat]?.isDTF;
  const vw = visMmW(o), vh = visMmH(o);
  if(vw <= sw + 0.01) return false;              // past al in de breedte
  let scaled = false;
  const fitsRot = vh <= sw + 0.01 && (isDTF || vw <= sh + 0.01);
  if(!fitsRot){
    // Gedraaid net niet passend (bijv. 29,7 x 21,13 cm op A4): draai en schaal
    // een heel klein beetje terug zodat het logo netjes op het vel staat.
    const TOL = 1.03;
    const okSmall = vh <= sw * TOL && (isDTF || vw <= sh * TOL);
    if(!okSmall) return false;
    const k = Math.min(sw / vh, isDTF ? 1 : sh / vw, 1);
    o._mmW *= k; o._mmH *= k;
    o.scaleX = (o._mmW * displayPxPerMm) / o.width;
    o.scaleY = (o._mmH * displayPxPerMm) / o.height;
    o.setCoords();
    scaled = true;
  }
  const a = ((o.angle || 0) % 360 + 360) % 360;
  const swapped = (a > 45 && a < 135) || (a > 225 && a < 315);
  o.rotate(swapped ? 0 : _packRotAngle(o));
  o.setCoords();
  const br = o.getBoundingRect(true, true);
  const nvw = visMmW(o), nvh = visMmH(o);
  const x = Math.max(0, Math.min(sw - nvw, o._mmLeft || 0));
  let y = Math.max(0, o._mmTop || 0);
  if(!isDTF) y = Math.min(y, Math.max(0, sh - nvh));
  o.left += x * displayPxPerMm - br.left;
  o.top  += y * displayPxPerMm - br.top;
  o.setCoords();
  o._mmLeft = x; o._mmTop = y;
  return scaled ? 2 : 1;
}

function setSizeMm(dim, val){
  const obj = getSelectedObj();
  if(!obj) return;
  if(state.unit==='cm') val *= 10;

  // The UI shows VISUAL dimensions (visMmW/visMmH). At 90°/270° rotation,
  // visual width = _mmH and visual height = _mmW. So when the user edits
  // "breedte" (dim='w'), they're changing the VISUAL width — which maps to
  // _mmH at 90°. We swap the dim parameter to target the correct logical dim.
  const a = ((obj.angle || 0) % 360 + 360) % 360;
  const isSwapped = (a > 45 && a < 135) || (a > 225 && a < 315);
  if(isSwapped) dim = (dim === 'w') ? 'h' : 'w';

  let newW, newH;
  if(_ratioLocked){
    // v2.66.8: slotje dicht = de verhouding van het logo zelf. Staat een logo
    // uit verhouding, dan herstelt een maat intypen dat. Alleen als de
    // verhouding bewust is losgelaten (slotje open) blijft die behouden.
    let ratio = obj._mmW / obj._mmH;
    if(!obj._freeRatio && _ratioDeviation(obj) > RATIO_TOLERANCE){
      const refs = _refRatios(obj);
      if(refs.length) ratio = refs[0];
    }
    if(dim==='w'){ newW = val; newH = val / ratio; }
    else { newH = val; newW = val * ratio; }
  } else {
    newW = dim==='w' ? val : obj._mmW;
    newH = dim==='h' ? val : obj._mmH;
  }

  // Apply to ALL copies of this logo (same _originalId)
  const oid = obj._originalId || obj._id;
  const siblings = canvas.getObjects().filter(o => (o._originalId || o._id) === oid);
  siblings.forEach(o => {
    o._mmW = newW;
    o._mmH = newH;
    if(!_ratioLocked) o._freeRatio = true;
    o.scaleX = (newW * displayPxPerMm) / o.width;
    o.scaleY = (newH * displayPxPerMm) / o.height;
    o.setCoords();
  });

  // Past het logo na het aanpassen niet meer in de breedte van het vel maar
  // gedraaid wel (bijv. 27 cm breed op A4), dan automatisch 90° draaien.
  let autoRotated = 0, autoScaled = 0;
  siblings.forEach(o => { const r = _autoRotateToFit(o); if(r) autoRotated++; if(r === 2) autoScaled++; });
  if(autoRotated && siblings.length === 1) toast(t(autoScaled ? 'autoScaledToFit' : 'autoRotatedToFit'), 'info', 4000);

  // Auto-repack so copies fill the sheet optimally at new size (skip in manual mode)
  if(siblings.length > 1 && !state.manualMode) repackAll();

  canvas.requestRenderAll();
  renderSelectedPanel();
  renderItemList();
  updateInfoBar();
  checkDpi(obj);
  pushUndo();
}

/* Align/distribute objects — called from multi-select panel.
   Breaks the activeSelection to work in canvas coordinates,
   then re-selects the objects afterward. */
function alignObjects(targets, action){
  if(!targets.length) return;
  pushUndo();
  // Break activeSelection so objects have canvas-absolute coords
  canvas.discardActiveObject();
  canvas.requestRenderAll();

  // Get bounding rects in canvas coords
  const items = targets.map(o => {
    o.setCoords();
    const br = o.getBoundingRect(true, true);
    return { o, br };
  });

  switch(action){
    case 'align-left': {
      const ref = Math.min(...items.map(i=>i.br.left));
      items.forEach(({o,br}) => { o.left += ref - br.left; o.setCoords(); });
      break;
    }
    case 'align-right': {
      const ref = Math.max(...items.map(i=>i.br.left+i.br.width));
      items.forEach(({o,br}) => { o.left += ref - (br.left+br.width); o.setCoords(); });
      break;
    }
    case 'align-top': {
      const ref = Math.min(...items.map(i=>i.br.top));
      items.forEach(({o,br}) => { o.top += ref - br.top; o.setCoords(); });
      break;
    }
    case 'align-bottom': {
      const ref = Math.max(...items.map(i=>i.br.top+i.br.height));
      items.forEach(({o,br}) => { o.top += ref - (br.top+br.height); o.setCoords(); });
      break;
    }
    case 'align-center-h': {
      const minL = Math.min(...items.map(i=>i.br.left));
      const maxR = Math.max(...items.map(i=>i.br.left+i.br.width));
      const cx = (minL+maxR)/2;
      items.forEach(({o,br}) => { o.left += cx - (br.left+br.width/2); o.setCoords(); });
      break;
    }
    case 'align-center-v': {
      const minT = Math.min(...items.map(i=>i.br.top));
      const maxB = Math.max(...items.map(i=>i.br.top+i.br.height));
      const cy = (minT+maxB)/2;
      items.forEach(({o,br}) => { o.top += cy - (br.top+br.height/2); o.setCoords(); });
      break;
    }
    case 'distribute-h': {
      if(items.length < 3) break;
      items.sort((a,b) => a.br.left - b.br.left);
      const totalW = items.reduce((s,i)=>s+i.br.width, 0);
      const minL = items[0].br.left;
      const maxR = items[items.length-1].br.left + items[items.length-1].br.width;
      const space = (maxR - minL - totalW) / (items.length - 1);
      let x = minL;
      items.forEach(({o,br}) => { o.left += x - br.left; x += br.width + space; o.setCoords(); });
      break;
    }
    case 'distribute-v': {
      if(items.length < 3) break;
      items.sort((a,b) => a.br.top - b.br.top);
      const totalH = items.reduce((s,i)=>s+i.br.height, 0);
      const minT = items[0].br.top;
      const maxB = items[items.length-1].br.top + items[items.length-1].br.height;
      const space = (maxB - minT - totalH) / (items.length - 1);
      let y = minT;
      items.forEach(({o,br}) => { o.top += y - br.top; y += br.height + space; o.setCoords(); });
      break;
    }

    // ── Canvas-level alignment (align to sheet) ──
    case 'canvas-align-left': {
      items.forEach(({o,br}) => { o.left += 0 - br.left; o.setCoords(); });
      break;
    }
    case 'canvas-align-right': {
      const cw = canvas.getWidth();
      items.forEach(({o,br}) => { o.left += cw - (br.left+br.width); o.setCoords(); });
      break;
    }
    case 'canvas-align-top': {
      items.forEach(({o,br}) => { o.top += 0 - br.top; o.setCoords(); });
      break;
    }
    case 'canvas-align-bottom': {
      const ch = canvas.getHeight();
      items.forEach(({o,br}) => { o.top += ch - (br.top+br.height); o.setCoords(); });
      break;
    }
    case 'canvas-align-center-h': {
      const cx = canvas.getWidth()/2;
      items.forEach(({o,br}) => { o.left += cx - (br.left+br.width/2); o.setCoords(); });
      break;
    }
    case 'canvas-align-center-v': {
      const cy = canvas.getHeight()/2;
      items.forEach(({o,br}) => { o.top += cy - (br.top+br.height/2); o.setCoords(); });
      break;
    }
  }

  // Sync mm values
  targets.forEach(o => syncMmFromPx(o));

  // Re-select the same objects so user can immediately align again
  if(targets.length === 1){
    canvas.setActiveObject(targets[0]);
  } else {
    const sel = new fabric.ActiveSelection(targets, { canvas });
    canvas.setActiveObject(sel);
  }
  canvas.requestRenderAll();
  renderSelectedPanel();
  pushUndo();
}

function actOnSelected(act){
  const obj = getSelectedObj();
  if(!obj) return;

  // Multi-select actions
  if(obj.type === 'activeSelection'){
    const objs = obj._objects || [];
    switch(act){
      case 'multi-rot':
        objs.forEach(o => { const cur = Math.round(((o.angle||0)%360+360)%360); o.rotate(cur===0?_packRotAngle(o):0); syncMmFromPx(o); });
        canvas.requestRenderAll();
        pushUndo();
        break;
      case 'multi-dup':
        // v2.64.0: als blok kopiëren, zodat onderlinge plaatsing (en een groep) behouden blijft
        if(copySelection(true)) pasteClipboard(null, true);
        else objs.forEach(o => duplicate(o));
        break;
      case 'multi-group':   groupSelected(); break;
      case 'multi-ungroup': ungroupSelected(); break;
      case 'multi-del':
        objs.forEach(o => canvas.remove(o));
        canvas.requestRenderAll();
        canvas.discardActiveObject();
        renderItemList();
        renderSelectedPanel();
        updateInfoBar();
        updateSummary();
        pushUndo();
        break;

      // ── Alignment actions ──
      // IMPORTANT: activeSelection objects have coords relative to group center.
      // We must break the selection, move objects on canvas, then re-select.
      case 'align-left':
      case 'align-right':
      case 'align-top':
      case 'align-bottom':
      case 'align-center-h':
      case 'align-center-v':
      case 'distribute-h':
      case 'distribute-v':
      case 'canvas-align-left':
      case 'canvas-align-right':
      case 'canvas-align-top':
      case 'canvas-align-bottom':
      case 'canvas-align-center-h':
      case 'canvas-align-center-v': {
        alignObjects(objs.slice(), act);
        break;
      }
    }
    return;
  }

  // Single-select actions
  switch(act){
    case 'edit-logo': {
      // Teksten heropenen in de teksteditor: effecten (outline, buiging) zijn dan
      // gewoon terug te draaien door de waardes aan te passen of op 0 te zetten
      if(obj._textParams && window.gsbTextEditor && gsbTextEditor.openEdit){ gsbTextEditor.openEdit(obj); break; }
      if(window.gsbLogoEditor) window.gsbLogoEditor.open(obj);
      break;
    }
    case 'rot90': { const cur = Math.round(((obj.angle||0)%360+360)%360); obj.rotate(cur===0?_packRotAngle(obj):0); canvas.requestRenderAll(); syncMmFromPx(obj); pushUndo(); break; }
    case 'dup':   duplicate(obj); break;
    case 'del':   removeObj(obj); break;
    case 'canvas-align-left':
    case 'canvas-align-right':
    case 'canvas-align-top':
    case 'canvas-align-bottom':
    case 'canvas-align-center-h':
    case 'canvas-align-center-v': {
      alignObjects([obj], act);
      break;
    }
  }
}

/* Zoekt een vrije plek voor een kopie. Rekent met de VISUELE maten (bij 90°
   zijn die gewisseld) en probeert, als het zo niet past, de kopie 90° gedraaid.
   Geeft { spot, angle } terug of null. */
function _dupPick(mmW, mmH, angle, oid){
  const swp = a => { a = ((a % 360) + 360) % 360; return (a > 45 && a < 135) || (a > 225 && a < 315); };
  const vw = swp(angle) ? mmH : mmW, vh = swp(angle) ? mmW : mmH;
  let spot = findFreeSpotOrNull(vw, vh);
  if(spot) return { spot, angle };
  const rotAngle = swp(angle) ? 0 : _rotAngleFor(oid, mmW, mmH);
  spot = findFreeSpotOrNull(vh, vw);
  if(spot) return { spot, angle: rotAngle };
  // Niets vrij zonder te schuiven: past het als alles opnieuw wordt ingedeeld?
  // (vaste formaten; de bestaande logo's mogen dan draaien/verplaatsen)
  if(_canFitByRepack(mmW, mmH, oid, 1)) return { spot:{ x:0, y:0 }, angle, repack:true };
  // Anders: DTF-rol laten groeien (of melding), eerst in huidige stand
  spot = ensureSpotOnAnySheet(vw, vh);
  return spot ? { spot, angle } : null;
}
// Zet een (mogelijk gedraaide) kloon met de bovenhoek van zijn zichtbare vak op x,y
function _dupAlign(clone, x, y){
  clone.setCoords();
  const br = clone.getBoundingRect(true, true);
  clone.left += x * displayPxPerMm - br.left;
  clone.top  += y * displayPxPerMm - br.top;
  clone.setCoords();
}

function duplicate(obj){
  // Capture needed props BEFORE any tab switch so we don't lose the source.
  const mmW = obj._mmW, mmH = obj._mmH;
  const srcAngle = obj.angle || 0;
  const srcProps = {
    _originalId: obj._originalId,
    _name: obj._name,
    _naturalW: obj._naturalW,
    _naturalH: obj._naturalH,
  };
  const natW = obj.width, natH = obj.height;

  // For raster images we can clone synchronously by reusing the existing
  // HTMLImageElement. For SVG groups we fall back to the async enliven path.
  if(obj.type === 'image'){
    const imgEl = obj.getElement();
    const pick = _dupPick(mmW, mmH, srcAngle, obj._originalId || obj._id);
    if(!pick) return;
    const spot = pick.spot, angle = pick.angle;
    const clone = new fabric.Image(imgEl, {
      originX:'left', originY:'top',
      angle, flipX:false, flipY:false,
      scaleX: (mmW * displayPxPerMm) / natW,
      scaleY: (mmH * displayPxPerMm) / natH,
      left: spot.x * displayPxPerMm,
      top:  spot.y * displayPxPerMm,
    });
    clone._id = ++idCounter;
    clone._originalId = srcProps._originalId;
    clone._name = srcProps._name;
    clone._naturalW = srcProps._naturalW;
    clone._naturalH = srcProps._naturalH;
    clone._mmW = mmW;
    clone._mmH = mmH;
    clone._mmLeft = spot.x;
    clone._mmTop  = spot.y;
    delete clone._userGroup;
    if(angle) _dupAlign(clone, spot.x, spot.y);
    attachObjListeners(clone);
    canvas.add(clone);
    if(pick.repack){ repackAll({ silent:true, noUndo:true }); toast(t('dupRepacked'), 'info', 3500); }
    canvas.setActiveObject(clone);
    canvas.requestRenderAll();
    renderItemList();
    updateInfoBar();
    updateSummary();
    pushUndo();
    return;
  }

  // SVG / group path — rebuild via JSON (async).
  const srcJson = obj.toJSON(FABRIC_EXTRA_PROPS);
  const pick = _dupPick(mmW, mmH, srcAngle, obj._originalId || obj._id);
  if(!pick) return;
  const spot = pick.spot, angle = pick.angle;
  fabric.util.enlivenObjects([srcJson], ([clone])=>{
    if(!clone){ toast(t('addLogoFirst'),'warn'); return; }
    clone._id = ++idCounter;
    clone._originalId = srcProps._originalId;
    clone._name = srcProps._name;
    clone._naturalW = srcProps._naturalW;
    clone._naturalH = srcProps._naturalH;
    clone._mmW = mmW;
    clone._mmH = mmH;
    clone._mmLeft = spot.x;
    clone._mmTop  = spot.y;
    clone.set({
      originX:'left', originY:'top',
      angle, flipX:false, flipY:false,
      scaleX: (mmW * displayPxPerMm) / natW,
      scaleY: (mmH * displayPxPerMm) / natH,
      left: spot.x * displayPxPerMm,
      top:  spot.y * displayPxPerMm,
    });
    delete clone._userGroup;   // kopie hoort niet bij de groep van het origineel
    if(angle) _dupAlign(clone, spot.x, spot.y);
    attachObjListeners(clone);
    canvas.add(clone);
    if(pick.repack){ repackAll({ silent:true, noUndo:true }); toast(t('dupRepacked'), 'info', 3500); }
    canvas.setActiveObject(clone);
    canvas.requestRenderAll();
    renderItemList();
    updateInfoBar();
    updateSummary();
    pushUndo();
  });
}

/* ── Dupliceer als NIEUW logo (eigen bestand in de lijst) ──
   Anders dan duplicate() krijgt de kopie een EIGEN originalId en
   registry-entry. Use case: één vector logo dat 1x zwart en 1x wit
   op het vel moet — elke kopie is daarna apart te verkleuren, zonder
   het bestand twee keer te hoeven uploaden. Bronnen (SVG-source en
   originele PDF-buffer) worden meegekopieerd zodat de kopie dezelfde
   vector-export houdt. */
function _dupLogoName(base){
  const suffix = t('dupSuffix');
  const existing = new Set([..._logoRegistry.values()].map(r => r.name));
  let name = `${base} (${suffix})`;
  let n = 2;
  while(existing.has(name)){ name = `${base} (${suffix} ${n})`; n++; }
  return name;
}

function duplicateAsNewLogo(g){
  const src = g.sampleObj;
  if(!src){ toast(t('dupNeedsPlaced'), 'warn'); return; }
  const mmW = src._mmW, mmH = src._mmH;
  const natW = src.width, natH = src.height;
  // Plek zoeken met de VISUELE maten van het bronlogo (bij 90° gewisseld) en
  // zo nodig de kopie 90° draaien — anders 'geen plek' bij een gedraaid logo.
  const pick = _dupPick(mmW, mmH, src.angle || 0, '__newlogo');
  if(!pick) return;
  const spot = pick.spot, dupAngle = pick.angle;
  const newName = _dupLogoName(g.name || 'logo');

  const srcJson = src.toJSON(FABRIC_EXTRA_PROPS);
  fabric.util.enlivenObjects([srcJson], ([clone])=>{
    if(!clone){ toast(t('addLogoFirst'),'warn'); return; }
    const newOid = ++idCounter;
    clone._id = newOid;
    clone._originalId = newOid;    // eigen identiteit = eigen bestand in de lijst
    clone._name = newName;
    clone._naturalW = src._naturalW;
    clone._naturalH = src._naturalH;
    clone._mmW = mmW;
    clone._mmH = mmH;
    clone._mmLeft = spot.x;
    clone._mmTop  = spot.y;
    delete clone._userGroup;
    // bronnen meekopiëren: vector-export en (her)bewerking blijven werken
    const svgSrc = src._rasterEdited ? null : getSvgSource(src);
    if(svgSrc){ clone._svgSource = svgSrc; svgSourceStore.set(newOid, svgSrc); }
    const pris = pristineSvgStore.get(g.originalId) || svgSrc;
    if(pris) pristineSvgStore.set(newOid, pris);
    if(pdfSourceBuffers.has(g.originalId)) pdfSourceBuffers.set(newOid, pdfSourceBuffers.get(g.originalId));
    clone.set({
      originX:'left', originY:'top',
      angle: dupAngle, flipX:false, flipY:false,
      scaleX: (mmW * displayPxPerMm) / natW,
      scaleY: (mmH * displayPxPerMm) / natH,
      left: spot.x * displayPxPerMm,
      top:  spot.y * displayPxPerMm,
    });
    if(dupAngle) _dupAlign(clone, spot.x, spot.y);
    clone.objectCaching = false;
    if(clone._objects) clone._objects.forEach(c => { c.objectCaching = false; });
    attachObjListeners(clone);
    canvas.add(clone);
    registerLogo(clone);
    if(pick.repack){ repackAll({ silent:true, noUndo:true }); toast(t('dupRepacked'), 'info', 3500); }
    canvas.setActiveObject(clone);
    state.selectedId = clone._id;
    canvas.requestRenderAll();
    renderItemList();
    renderSelectedPanel();
    updateInfoBar();
    updateSummary();
    pushUndo();
    toast(t('toastLogoDuplicated', newName), 'success', 3000);
  });
}

function removeObj(obj){
  if(state.fillTemplate && obj._originalId === state.fillTemplate.originalId){
    state.fillTemplate = null;
  }
  canvas.remove(obj);
  renderItemList();
  renderSelectedPanel();
  updateInfoBar();
  updateSummary();
  pushUndo();
}

document.getElementById('clearBtn').onclick = ()=>{
  if(!canvas.getObjects().length) return;
  confirmModal(t('clearTitle'), t('clearBody')).then(ok=>{
    if(!ok) return;
    canvas.clear();
    state.fillTemplate = null;
    state.selectedId = null;
    // Reset DTF roll length to 1 meter
    if(SHEET_FORMATS[state.sheetFormat]?.isDTF){
      state.rollLengthM = 1;
      state.sheet.h = 1000;
      resizeSheet();
      renderSheetFormatPicker();
    }
    // Logo registry is kept — logos stay in the list with count 0
    renderItemList();
    renderSelectedPanel();
    updateInfoBar();
    updateSummary();
    pushUndo();
    toast(t('clearDone'),'success');
  });
};

/* =========================================================
   ITEM LIST (grouped by _originalId)
   ========================================================= */
/* Thumbnail cache — keyed by _originalId, invalidated on recolor / resize */
const _thumbCache = new Map();
function invalidateThumb(originalId){ _thumbCache.delete(originalId); }
function invalidateAllThumbs(){ _thumbCache.clear(); }

/* Logo registry — keeps uploaded logo metadata even after clearing the canvas.
   Key = _originalId, Value = { name, mmW, mmH, naturalW, naturalH, serialized (Fabric JSON) } */
const _logoRegistry = new Map();
function registerLogo(obj){
  const oid = obj._originalId ?? obj._id;
  if(_logoRegistry.has(oid)) return;
  _logoRegistry.set(oid, {
    originalId: oid,
    name: obj._name,
    mmW: obj._mmW,
    mmH: obj._mmH,
    naturalW: obj._naturalW,
    naturalH: obj._naturalH,
    json: obj.toJSON(FABRIC_EXTRA_PROPS),
  });
}

function renderItemList(){
  const list = document.getElementById('itemList');

  // If user is actively editing a stepper input inside the list, skip full rebuild
  // to prevent losing focus. Still update the count header so it stays accurate.
  const activeEl = document.activeElement;
  if(activeEl && activeEl.tagName === 'INPUT' && activeEl.closest('#itemList .count-stepper')){
    // Lightweight count update only
    const uniqueIds = new Set();
    let totalObjs = 0;
    canvas.getObjects().forEach(o=>{ if(o._mmW){ uniqueIds.add(o._originalId ?? o._id); totalObjs++; } });
    for(const [oid] of _logoRegistry) uniqueIds.add(oid);
    document.getElementById('itemCount').textContent = `(${uniqueIds.size} ${uniqueIds.size===1?t('logo'):t('logos')} · ${totalObjs} ${t('copies')})`;
    // Is er een logo bijgekomen of weggehaald? Dan moet de lijst wél opnieuw opgebouwd worden —
    // anders verschijnt een nieuw logo pas zodra de focus uit het aantal-veld is (klik op het canvas).
    const shownIds = new Set([...list.querySelectorAll('.count-stepper')].map(s => String(s.dataset.oid)));
    const sameSet = shownIds.size === uniqueIds.size && [...uniqueIds].every(id => shownIds.has(String(id)));
    if(sameSet){ _updatePurgeBtn(); return; }
  }

  const groups = new Map();
  canvas.getObjects().forEach(o=>{
    if(!o._mmW) return;
    const oid = o._originalId ?? o._id;
    if(!groups.has(oid)){
      groups.set(oid, { originalId:oid, name:o._name, objs:[], sampleObj:o, naturalW:o._naturalW, naturalH:o._naturalH });
    }
    groups.get(oid).objs.push(o);
  });
  // Merge in registry entries that have no canvas objects (cleared logos)
  for(const [oid, reg] of _logoRegistry){
    if(!groups.has(oid)){
      groups.set(oid, { originalId:oid, name:reg.name, objs:[], sampleObj:null, naturalW:reg.naturalW, naturalH:reg.naturalH, regMmW:reg.mmW, regMmH:reg.mmH });
    }
  }

  // Single canvas: count only live objects
  const globalCounts = new Map();
  for(const [oid, g] of groups) globalCounts.set(oid, g.objs.length);
  const globalUniqueIds = new Set(groups.keys());
  const totalGlobalObjs = canvas.getObjects().filter(o=>o._mmW).length;

  document.getElementById('itemCount').textContent = `(${globalUniqueIds.size} ${globalUniqueIds.size===1?t('logo'):t('logos')} · ${totalGlobalObjs} ${t('copies')})`;

  if(!groups.size){
    list.innerHTML = `<p class="empty">${t('listEmpty')}</p>`;
    updateSummary();
    _updatePurgeBtn();
    return;
  }

  list.innerHTML = '';
  // Sort groups by _logoRegistry insertion order (= upload order) for stable display
  const registryOrder = new Map();
  { let _ri = 0; for(const k of _logoRegistry.keys()) registryOrder.set(k, _ri++); }
  const sortedGroups = [...groups.values()].sort((a, b) => {
    const ai = registryOrder.has(a.originalId) ? registryOrder.get(a.originalId) : -1;
    const bi = registryOrder.has(b.originalId) ? registryOrder.get(b.originalId) : -1;
    // Items not in registry go to the end
    return (ai === -1 ? Infinity : ai) - (bi === -1 ? Infinity : bi);
  });
  sortedGroups.forEach(g=>{
    const sample = g.sampleObj;
    // Show VISUAL dimensions in the item list (consistent with selected panel)
    const mmW = sample ? visMmW(sample) : (g.regMmW || 0);
    const mmH = sample ? visMmH(sample) : (g.regMmH || 0);
    const dpi = sample ? dpiStatus(calcEffectiveDpi(sample)) : { cls:'ok', label:'—' };
    const wmm = mmW.toFixed(0), hmm = mmH.toFixed(0);
    const wcm = (mmW/10).toFixed(1), hcm = (mmH/10).toFixed(1);
    const sizeLabel = state.unit==='mm' ? `${wmm}×${hmm} mm` : `${wcm}×${hcm} cm`;
    const isSelected = g.objs.some(o => o._id === state.selectedId);
    const globalCount = globalCounts.get(g.originalId) || 0;

    const row = document.createElement('div');
    row.className = 'item-row item-row-v3' + (isSelected ? ' selected' : '') + (globalCount === 0 ? ' item-row-empty' : '');
    row.innerHTML = `
      <div class="item-top">
        <div class="item-thumb"></div>
        <div class="item-info-v3">
          <div class="name" title="${escapeHtml(g.name)}">${escapeHtml(g.name)}</div>
          <div class="item-meta-line meta">${sizeLabel} · <span class="dpi-pill ${dpi.cls}" style="font-size:.6rem">${dpi.label}</span></div>
        </div>
      </div>
      <div class="item-foot">
        <div class="count-stepper" data-oid="${g.originalId}">
          <button type="button" data-act="dec" aria-label="−">−</button>
          <input type="number" min="0" value="${globalCount}" />
          <button type="button" data-act="inc" aria-label="+">+</button>
        </div>
        <button type="button" class="row-dup" title="${t('rowDupNewLogo')}" aria-label="${t('rowDupNewLogo')}"><svg viewBox="0 0 24 24"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button>
        <button type="button" class="row-del" title="${t('tbDel')}" aria-label="${t('tbDel')}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
    `;
    row.addEventListener('click', e=>{
      if(e.target.closest('.count-stepper')) return;
      if(e.target.closest('.row-del')) return;
      if(sample){
        canvas.setActiveObject(sample);
        state.selectedId = sample._id;
        canvas.requestRenderAll();
        renderSelectedPanel();
      }
      renderItemList();
    });
    const stepper = row.querySelector('.count-stepper');
    const inp = stepper.querySelector('input');
    // +/- buttons read the current INPUT value (not stale globalCount)
    stepper.querySelector('[data-act="dec"]').onclick = ()=>{
      const cur = Math.max(0, parseInt(inp.value,10) || 0);
      changeGroupCount(g.originalId, Math.max(0, cur - 1));
    };
    stepper.querySelector('[data-act="inc"]').onclick = ()=>{
      const cur = Math.max(0, parseInt(inp.value,10) || 0);
      changeGroupCount(g.originalId, cur + 1);
    };
    // Debounced oninput: typing a number applies it after a short delay
    let _stepperTimer = null;
    inp.oninput = ()=>{
      clearTimeout(_stepperTimer);
      _stepperTimer = setTimeout(()=>{
        const v = Math.max(0, parseInt(inp.value,10) || 0);
        changeGroupCount(g.originalId, v);
      }, 600);
    };
    inp.onchange = ()=>{
      clearTimeout(_stepperTimer);
      const v = Math.max(0, parseInt(inp.value,10) || 0);
      changeGroupCount(g.originalId, v);
    };
    row.querySelector('.row-dup').onclick = (e)=>{
      e.stopPropagation();
      duplicateAsNewLogo(g);
    };
    row.querySelector('.row-del').onclick = (e)=>{
      e.stopPropagation();
      if(state.fillTemplate && state.fillTemplate.originalId === g.originalId){
        state.fillTemplate = null;
      }
      // Remove group from canvas AND from registry
      g.objs.forEach(o => canvas.remove(o));
      _logoRegistry.delete(g.originalId);
      _thumbCache.delete(g.originalId);
      if(g.objs.some(o => o._id === state.selectedId)) state.selectedId = null;
      canvas.discardActiveObject();
      canvas.requestRenderAll();
      renderItemList();
      renderSelectedPanel();
      updateInfoBar();
      updateSummary();
      updateFillBtn();
    };
    {
      const oid = g.originalId;
      if(sample){
        if(_thumbCache.has(oid)){
          row.querySelector('.item-thumb').style.backgroundImage = `url(${_thumbCache.get(oid)})`;
        } else {
          try {
            const objPxW = sample.width * sample.scaleX;
            const objPxH = sample.height * sample.scaleY;
            const thumbTarget = 80;
            const thumbMult = Math.min(2, Math.max(0.3, thumbTarget / Math.max(objPxW, objPxH, 1)));
            const mini = sample.toDataURL({ format:'png', multiplier: thumbMult });
            _thumbCache.set(oid, mini);
            row.querySelector('.item-thumb').style.backgroundImage = `url(${mini})`;
          } catch(e){}
        }
      } else if(_thumbCache.has(oid)){
        // Cleared logo — use cached thumbnail
        row.querySelector('.item-thumb').style.backgroundImage = `url(${_thumbCache.get(oid)})`;
      }
    }
    list.appendChild(row);
  });
  updateSummary();
  _updatePurgeBtn();
}

/* "Alle logo's definitief verwijderen": alleen zichtbaar als het vel leeg is maar er nog
   (doorzichtige) logo's in de lijst staan. Die blijven na "Vel leegmaken" bewust bewaard
   (zodat je ze opnieuw kunt plaatsen), maar houden geheugen vast: SVG-bronnen, PDF-buffers,
   miniaturen en de undo-geschiedenis. */
function _updatePurgeBtn(){
  const btn = document.getElementById('purgeLogosBtn');
  if(!btn) return;
  const sheetEmpty = !canvas.getObjects().some(o => o._mmW);
  btn.style.display = (sheetEmpty && _logoRegistry.size > 0) ? '' : 'none';
}
function purgeAllLogos(){
  if(canvas.getObjects().some(o => o._mmW)) return;   // alleen bij een leeg vel
  const n = _logoRegistry.size;
  _logoRegistry.clear();
  _thumbCache.clear();
  svgSourceStore.clear();
  pristineSvgStore.clear();
  pdfSourceBuffers.clear();
  _rotPref.clear();
  _thinCache.clear();
  warnedDpiIds.clear();
  state.fillTemplate = null;
  state.selectedId = null;
  // Undo-geschiedenis bevat kopieën van de verwijderde logo's → ook leeg (anders blijft het geheugen bezet)
  undoRedoStack.undo = [];
  undoRedoStack.redo = [];
  undoRedoStack._statsDirty = true;
  undoRedoStack._statsCache = null;
  _clearImgSrcPool();                  // vel is leeg, dus geen verwijzingen meer nodig
  _committedState = _currentUndoState();
  updateUndoRedoButtons();
  renderItemList();
  renderSelectedPanel();
  updateInfoBar();
  updateSummary();
  pushUndo();
  toast(t('purgeDone', n), 'success');
}
document.getElementById('purgeLogosBtn')?.addEventListener('click', ()=>{
  if(canvas.getObjects().some(o => o._mmW)) return;
  confirmModal(t('purgeTitle'), t('purgeBody')).then(ok=>{ if(ok) purgeAllLogos(); });
});

// Single canvas mode — no cross-tab helpers needed

// Build a serialized fabric.Image clone from a template POJO, positioned
// at the given slot. Returns a JSON-ready plain object ready to be pushed
// into tab.json.objects.
function buildSerializedClone(tplObj, slot, mmW, mmH, natW, natH, baseAngle, newId, rotAngle){
  const clone = JSON.parse(JSON.stringify(tplObj));
  const sx = (mmW * displayPxPerMm) / natW;
  const sy = (mmH * displayPxPerMm) / natH;
  clone.originX = 'center';
  clone.originY = 'center';
  clone.angle   = slot.rotated ? (rotAngle || 90) : (baseAngle || 0);
  clone.flipX   = false;
  clone.flipY   = false;
  // Scales always based on LOGICAL (unrotated) dims — same formula for 0° and 90°.
  // At 90°, fabric auto-swaps visual width↔height via the angle.
  clone.scaleX  = sx;
  clone.scaleY  = sy;
  clone.left    = (slot.x + slot.w/2) * displayPxPerMm;
  clone.top     = (slot.y + slot.h/2) * displayPxPerMm;
  clone._id     = newId;
  clone._mmLeft = slot.x;
  clone._mmTop  = slot.y;
  // _mmW/_mmH = LOGICAL (unrotated) dims — slot.w/h are visual (possibly swapped)
  clone._mmW    = slot.rotated ? slot.h : slot.w;
  clone._mmH    = slot.rotated ? slot.w : slot.h;
  return clone;
}

// Pack as many clones as possible onto a SAVED (non-active) tab and
// append them to tab.json.objects. Returns number of copies added.
// Removed: tab-related functions (saveCurrentTabState, loadTabState, addSheetTab, removeSheetTab,
// switchToTab, renderSheetTabs, addClonesToSavedTab, removeClonesFromSavedTab,
// removeGroupFromAllSavedTabs, cleanupEmptyOverflowTabs) — DTF roll is now a single continuous canvas

/* changeGroupCount — global count editor for single canvas.
   Strategy: INCREMENTAL — only add new copies or remove excess.
   Existing copies keep their position so nothing "jumps." */
let _changeGroupBusy = false;
let _changeGroupQueued = null; // {originalId, targetCount} for queued call
function changeGroupCount(originalId, targetCount){
  targetCount = Math.max(0, targetCount);

  // Mutex: if already placing copies, queue the latest request
  if(_changeGroupBusy){
    _changeGroupQueued = { originalId, targetCount };
    return;
  }
  _changeGroupBusy = true;
  const _releaseMutex = () => {
    _changeGroupBusy = false;
    if(_changeGroupQueued){
      const q = _changeGroupQueued;
      _changeGroupQueued = null;
      setTimeout(() => changeGroupCount(q.originalId, q.targetCount), 0);
    }
  };

  // Gather live copies sorted top→bottom, left→right (stable removal order)
  const liveCopies = canvas.getObjects()
    .filter(o => o._originalId === originalId && o._mmW)
    .sort((a,b) => (a._mmTop - b._mmTop) || (a._mmLeft - b._mmLeft));
  const currentCount = liveCopies.length;

  // Helper: shrink DTF roll to fit content tightly
  const shrinkDTF = () => {
    if(!SHEET_FORMATS[state.sheetFormat]?.isDTF) return;
    const contentBottom = getContentBottomMm();
    const shrinkGap = state.gapMm || 0;
    const newH = Math.max(1000, Math.ceil((contentBottom + shrinkGap) / 100) * 100);
    if(newH < state.sheet.h){
      state.sheet.h = newH;
      state.rollLengthM = newH / 1000;
      resizeSheet();
      const inp = document.getElementById('rollLengthInput');
      if(inp) inp.value = state.rollLengthM;
    }
  };

  // ── Target = 0: remove all from canvas (keep in registry) ──
  if(targetCount === 0){
    if(state.fillTemplate && state.fillTemplate.originalId === originalId) state.fillTemplate = null;
    if(liveCopies.some(o => o._id === state.selectedId)) state.selectedId = null;
    canvas.discardActiveObject();
    liveCopies.forEach(o => canvas.remove(o));
    canvas.requestRenderAll();
    shrinkDTF();
    renderItemList();
    renderSelectedPanel();
    updateInfoBar();
    updateSummary();
    _releaseMutex();
    return;
  }

  // ── No live copies: re-create from registry ──
  if(currentCount === 0){
    const reg = _logoRegistry.get(originalId);
    if(!reg){ _releaseMutex(); return; }
    fabric.util.enlivenObjects([reg.json], (objs)=>{
      if(!objs.length) return;
      const obj = objs[0];
      obj._originalId = reg.originalId;
      obj._name = reg.name;
      obj._mmW = reg.mmW;
      obj._mmH = reg.mmH;
      obj._naturalW = reg.naturalW;
      obj._naturalH = reg.naturalH;
      const spot = ensureSpotOnAnySheet(reg.mmW, reg.mmH);
      if(!spot) return;
      obj._mmLeft = spot.x;
      obj._mmTop = spot.y;
      obj.scaleX = (reg.mmW * displayPxPerMm) / obj.width;
      obj.scaleY = (reg.mmH * displayPxPerMm) / obj.height;
      obj.left = spot.x * displayPxPerMm;
      obj.top = spot.y * displayPxPerMm;
      attachObjListeners(obj);
      canvas.add(obj);
      canvas.requestRenderAll();
      autoExtendIfNeeded();
      if(targetCount > 1){
        _releaseMutex();
        changeGroupCount(originalId, targetCount);
      } else {
        renderItemList();
        renderSelectedPanel();
        updateInfoBar();
        updateSummary();
        _releaseMutex();
      }
    });
    return;
  }

  // ── No change ──
  if(targetCount === currentCount){ _releaseMutex(); return; }

  // ── DECREASE: verwijder de LAATST TOEGEVOEGDE kopieën (v2.62.2) ──
  // Niet op positie: na indelen/optimaliseren staat de nieuwste kopie ergens
  // anders op het vel. Canvas-volgorde = toevoegvolgorde (blijft behouden bij undo).
  if(targetCount < currentCount){
    const _z = new Map(canvas.getObjects().map((o, i) => [o, i]));
    const toRemove = liveCopies.slice().sort((a, b) => _z.get(b) - _z.get(a)).slice(0, currentCount - targetCount);
    if(toRemove.some(o => o._id === state.selectedId)) state.selectedId = null;
    canvas.discardActiveObject();
    toRemove.forEach(o => canvas.remove(o));
    canvas.requestRenderAll();
    shrinkDTF();
    renderItemList();
    renderSelectedPanel();
    updateInfoBar();
    updateSummary();
    pushUndo();
    _releaseMutex();
    return;
  }

  // ── INCREASE: add only delta new copies, keep existing in place ──
  const delta = targetCount - currentCount;
  const liveSample = liveCopies[0];
  const rotA = _packRotAngle(liveSample); // liggende stand zonder op-de-kop (v2.62.2)

  // Use stored logical dims directly — always accurate regardless of rotation
  const mmW = liveSample._mmW;
  const mmH = liveSample._mmH;
  const natW = liveSample.width;
  const natH = liveSample.height;

  const srcProps = {
    _originalId: liveSample._originalId, _name: liveSample._name,
    _naturalW: liveSample._naturalW, _naturalH: liveSample._naturalH,
    _hasGradients: liveSample._hasGradients,
    _embeddedRasterW: liveSample._embeddedRasterW,
    _embeddedRasterH: liveSample._embeddedRasterH,
    _vectorOrigin: liveSample._vectorOrigin,
    _pdfPageW: liveSample._pdfPageW,
    _pdfPageH: liveSample._pdfPageH,
  };

  if(state.fillTemplate && state.fillTemplate.originalId === originalId){
    state.fillTemplate = null;
  }

  const nativeFits  = mmW <= state.sheet.w && mmH <= state.sheet.h;
  const rotatedFits = mmH <= state.sheet.w && mmW <= state.sheet.h;
  if(!nativeFits && !rotatedFits && !state.manualMode){
    toast(t('sizeTooLarge'), 'error');
    _releaseMutex();
    return;
  }

  // Find free spots for ONLY the delta new copies.
  // All existing canvas objects (including this group's copies) are automatic obstacles.
  let slots = packSpotsSmart(mmW, mmH, delta);
  if(SHEET_FORMATS[state.sheetFormat]?.isDTF && !state.manualMode){
    let growTries = 0;
    while(slots.length < delta && state.sheet.h + 1000 <= MAX_LENGTH_MM && growTries < 10){
      growRoll(1000);
      slots = packSpotsSmart(mmW, mmH, delta);
      growTries++;
    }
  }
  // In manual mode: if packer can't find spots, generate fallback positions
  // (centered on sheet with small offsets so user can see & drag them)
  if(state.manualMode && slots.length < delta){
    const existing = slots.length;
    const centerX = state.sheet.w / 2 - mmW / 2;
    const centerY = state.sheet.h / 2 - mmH / 2;
    for(let i = existing; i < delta; i++){
      const offset = (i - existing) * 3; // 3mm cascade per logo so they're distinguishable
      slots.push({ x: centerX + offset, y: centerY + offset, w: mmW, h: mmH, rotated: false });
    }
  }
  // Geen vrije plek zonder te schuiven? Kijk of het past als alle logo's opnieuw
  // worden ingedeeld (vaste formaten). Zo ja: kopieën toevoegen en daarna herindelen.
  let _forceRepack = false;
  if(slots.length < delta && _canFitByRepack(mmW, mmH, originalId, delta)){
    slots = [];
    for(let k = 0; k < delta; k++) slots.push({ x:0, y:0, w:mmW, h:mmH, rotated:false });
    _forceRepack = true;
  }
  if(slots.length === 0){
    toast(t(nativeFits || rotatedFits ? 'noRoomOnSheet' : 'sizeTooLarge'), 'error');
    _releaseMutex();
    return;
  }

  // --- Performance: disable auto-render during batch add ---
  canvas.renderOnAddRemove = false;

  // --- Performance: rasterize SVG groups to PNG for fast cloning ---
  const isGroup = liveSample.type === 'group';
  const rasterScale = 2;
  const rasterW = Math.round(natW * Math.abs(liveSample.scaleX || 1) * rasterScale);
  const rasterH = Math.round(natH * Math.abs(liveSample.scaleY || 1) * rasterScale);

  // Show percentage counter for large batches — use setTimeout to let browser render
  const _startCloning = () => {
  const placeNewClones = (imgDataUrl) => {
    const addClone = (slot) => {
      return new Promise(resolve => {
        if(imgDataUrl){
          fabric.Image.fromURL(imgDataUrl, img => {
            if(!img){ console.warn('[GSB] aantal: kloon mislukt'); resolve(); return; }
            const newId = ++idCounter;
            img._id = newId;
            img._originalId = srcProps._originalId;
            img._name = srcProps._name;
            img._naturalW = srcProps._naturalW;
            img._naturalH = srcProps._naturalH;
            if(srcProps._hasGradients) img._hasGradients = srcProps._hasGradients;
            if(srcProps._embeddedRasterW) img._embeddedRasterW = srcProps._embeddedRasterW;
            if(srcProps._embeddedRasterH) img._embeddedRasterH = srcProps._embeddedRasterH;
            if(srcProps._vectorOrigin) img._vectorOrigin = srcProps._vectorOrigin;
            if(srcProps._pdfPageW) img._pdfPageW = srcProps._pdfPageW;
            if(srcProps._pdfPageH) img._pdfPageH = srcProps._pdfPageH;
            img._mmW = slot.rotated ? slot.h : slot.w;
            img._mmH = slot.rotated ? slot.w : slot.h;
            img._mmLeft = slot.x; img._mmTop = slot.y;
            img.originX = 'center'; img.originY = 'center';
            img.angle = slot.rotated ? rotA : 0;
            img.flipX = false; img.flipY = false;
            img.scaleX = (img._mmW * displayPxPerMm) / img.width;
            img.scaleY = (img._mmH * displayPxPerMm) / img.height;
            img.left = (slot.x + slot.w/2) * displayPxPerMm;
            img.top  = (slot.y + slot.h/2) * displayPxPerMm;
            attachObjListeners(img);
            canvas.add(img);
            resolve();
          }, { crossOrigin: 'anonymous' });
        } else {
          const tplObj = liveSample.toObject(FABRIC_EXTRA_PROPS);
          const obj = buildSerializedClone(tplObj, slot, mmW, mmH, natW, natH, 0, ++idCounter, rotA);
          obj._originalId = srcProps._originalId;
          obj._name = srcProps._name;
          obj._naturalW = srcProps._naturalW;
          obj._naturalH = srcProps._naturalH;
          fabric.util.enlivenObjects([obj], ([clone]) => {
            if(!clone){ console.warn('[GSB] aantal: kloon mislukt'); resolve(); return; }
            if(srcProps._hasGradients) clone._hasGradients = srcProps._hasGradients;
            if(srcProps._vectorOrigin) clone._vectorOrigin = srcProps._vectorOrigin;
            if(srcProps._embeddedRasterW) clone._embeddedRasterW = srcProps._embeddedRasterW;
            if(srcProps._embeddedRasterH) clone._embeddedRasterH = srcProps._embeddedRasterH;
            if(srcProps._pdfPageW) clone._pdfPageW = srcProps._pdfPageW;
            if(srcProps._pdfPageH) clone._pdfPageH = srcProps._pdfPageH;
            attachObjListeners(clone);
            canvas.add(clone);
            resolve();
          });
        }
      });
    };

    const BATCH = 32;
    let idx = 0;
    const nextBatch = () => {
      const batch = slots.slice(idx, idx + BATCH);
      idx += BATCH;
      // Update loader progress as percentage
      if(delta > 10){
        const done = Math.min(idx, slots.length);
        showCanvasLoader(Math.round((done / slots.length) * 90), "Logo's plaatsen");
      }
      Promise.all(batch.map(slot => addClone(slot))).then(() => {
        if(idx < slots.length){
          setTimeout(nextBatch, 0);
        } else {
          if(delta > 10 && !state.manualMode) showCanvasLoader(95, 'Indeling optimaliseren');
          canvas.renderOnAddRemove = true; // restore after batch
          canvas.requestRenderAll();
          autoExtendIfNeeded();
          shrinkDTF();
          // Auto-optimize layout when adding many copies at once, or when there are
          // several different logos on the sheet (houdt gelijke logo's bij elkaar).
          // Skipped in manual mode.
          const _multiLogo = new Set(canvas.getObjects().filter(o=>o._mmW).map(o=>o._originalId)).size > 1;
          if((delta > 10 || _multiLogo || _forceRepack) && !state.manualMode){
            // Use setTimeout to let the loader text update render before repack blocks
            setTimeout(() => {
              repackAll();
              hideCanvasLoader();
              _releaseMutex();
            }, 50);
          } else {
            renderItemList();
            renderSelectedPanel();
            updateInfoBar();
            updateSummary();
            pushUndo();
            hideCanvasLoader();
            _releaseMutex();
          }
          if(_forceRepack) toast(t('dupRepacked'), 'info', 3500);
          else if(slots.length < delta){
            toast(t(nativeFits || rotatedFits ? 'noRoomOnSheet' : 'sizeTooLarge'), 'warn');
          }
        }
      });
    };
    nextBatch();
  };

  if(isGroup){
    // Use liveSample.toDataURL() — renders the group exactly as displayed on canvas
    // This guarantees no mirroring/flipping issues from SVG transforms
    const savedAngle = liveSample.angle;
    const savedFlipX = liveSample.flipX;
    const savedFlipY = liveSample.flipY;
    liveSample.set({ angle: 0, flipX: false, flipY: false });
    liveSample.setCoords();
    const dataUrl = liveSample.toDataURL({
      format: 'png',
      multiplier: rasterScale,
    });
    liveSample.set({ angle: savedAngle, flipX: savedFlipX, flipY: savedFlipY });
    liveSample.setCoords();
    placeNewClones(dataUrl);
  } else if(liveSample.type === 'image'){
    // Already a rasterized image — reuse its element src for fast cloning
    const el = liveSample.getElement();
    const src = el && el.src ? el.src : null;
    if(src){
      placeNewClones(src);
    } else {
      placeNewClones(null);
    }
  } else {
    placeNewClones(null);
  }
  }; // end _startCloning

  if(delta > 10){
    showCanvasLoader(0, "Logo's plaatsen");
    setTimeout(_startCloning, 30); // let browser render the 0% before heavy work
  } else {
    _startCloning();
  }
}

function escapeHtml(s){ return String(s).replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }

/* =========================================================
   BACKGROUND REMOVAL
   ========================================================= */
// updateBgRemoveBtn is now a no-op; bg remove is wired inside renderSelectedPanel
function updateBgRemoveBtn(){}

function removeWhiteBg(obj, threshold){
  const imgEl = obj.getElement();
  const tmp = document.createElement('canvas');
  tmp.width = imgEl.naturalWidth || imgEl.width;
  tmp.height = imgEl.naturalHeight || imgEl.height;
  const tctx = tmp.getContext('2d');
  tctx.drawImage(imgEl, 0, 0);
  const data = tctx.getImageData(0,0,tmp.width,tmp.height);
  const px = data.data;
  for(let i=0; i<px.length; i+=4){
    if(px[i] >= threshold && px[i+1] >= threshold && px[i+2] >= threshold){
      px[i+3] = 0;
    }
  }
  tctx.putImageData(data, 0, 0);

  /* --- Auto-crop: find bounding box of non-transparent pixels --- */
  const w = tmp.width, h = tmp.height;
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for(let y = 0; y < h; y++){
    for(let x = 0; x < w; x++){
      if(px[(y * w + x) * 4 + 3] > 0){
        if(x < minX) minX = x;
        if(x > maxX) maxX = x;
        if(y < minY) minY = y;
        if(y > maxY) maxY = y;
      }
    }
  }

  // Only crop if there's meaningful transparent border (> 2% on any side)
  const hasContent = maxX >= minX && maxY >= minY;
  const leftPct  = hasContent ? minX / w : 0;
  const topPct   = hasContent ? minY / h : 0;
  const rightPct = hasContent ? (w - 1 - maxX) / w : 0;
  const botPct   = hasContent ? (h - 1 - maxY) / h : 0;
  const shouldCrop = hasContent && (leftPct > 0.02 || topPct > 0.02 || rightPct > 0.02 || botPct > 0.02);

  let finalDataUrl, finalW, finalH, cropRatioW, cropRatioH;
  if(shouldCrop){
    const cropW = maxX - minX + 1;
    const cropH = maxY - minY + 1;
    const cropCanvas = document.createElement('canvas');
    cropCanvas.width = cropW;
    cropCanvas.height = cropH;
    const cctx = cropCanvas.getContext('2d');
    cctx.putImageData(tctx.getImageData(minX, minY, cropW, cropH), 0, 0);
    finalDataUrl = cropCanvas.toDataURL('image/png');
    finalW = cropW;
    finalH = cropH;
    cropRatioW = cropW / w;
    cropRatioH = cropH / h;
    console.log(`[GSB BgRemove] Auto-crop: ${w}×${h} → ${cropW}×${cropH} (removed ${((1 - cropRatioW * cropRatioH) * 100).toFixed(1)}% transparent area)`);
  } else {
    finalDataUrl = tmp.toDataURL('image/png');
    finalW = w;
    finalH = h;
    cropRatioW = 1;
    cropRatioH = 1;
  }

  fabric.Image.fromURL(finalDataUrl, newImg=>{
    /* Keep the same scale per natural pixel — the bounding box shrinks
       because the image now has fewer natural pixels after crop. */
    newImg.set({
      left: obj.left, top: obj.top, angle: obj.angle, flipX: obj.flipX, flipY: obj.flipY,
      scaleX: obj.scaleX, scaleY: obj.scaleY,
    });
    newImg._id = obj._id;
    newImg._originalId = obj._originalId;
    newImg._name = obj._name;
    newImg._naturalW = finalW;
    newImg._naturalH = finalH;
    newImg._mmW = obj._mmW * cropRatioW;
    newImg._mmH = obj._mmH * cropRatioH;
    newImg._mmLeft = obj._mmLeft;
    newImg._mmTop = obj._mmTop;
    // Preserve vector-origin flag so DPI stays correct after bg removal
    if(obj._vectorOrigin) newImg._vectorOrigin = obj._vectorOrigin;
    const bgSvg = getSvgSource(obj);
    if(bgSvg) newImg._svgSource = bgSvg;
    if(obj._hasGradients) newImg._hasGradients = obj._hasGradients;
    if(obj._embeddedRasterW) newImg._embeddedRasterW = obj._embeddedRasterW;
    if(obj._embeddedRasterH) newImg._embeddedRasterH = obj._embeddedRasterH;
    if(obj._pdfPageW) newImg._pdfPageW = obj._pdfPageW;
    if(obj._pdfPageH) newImg._pdfPageH = obj._pdfPageH;
    if(obj._isFillTile) newImg._isFillTile = obj._isFillTile; if(obj._userGroup) newImg._userGroup = obj._userGroup;
    attachObjListeners(newImg);
    canvas.remove(obj);
    canvas.add(newImg);
    canvas.setActiveObject(newImg);
    canvas.requestRenderAll();
    syncMmFromPx(newImg);
    renderItemList();
    toast(t('bgRemoved'),'success');
  });
}

/* =========================================================
   FILL SHEET
   ========================================================= */
const fillBtn = document.getElementById('fillSheetBtn');

function updateFillBtn(){
  const obj = getSelectedObj();
  // Enable if a logo is selected, OR if exactly 1 unique logo exists on canvas
  if(obj && obj._mmW){
    fillBtn.disabled = false;
  } else {
    const logos = canvas.getObjects().filter(o => o._mmW);
    const uniqueIds = new Set(logos.map(o => o._originalId));
    fillBtn.disabled = uniqueIds.size !== 1;
  }
}

fillBtn.onclick = ()=>{
  let obj = getSelectedObj();
  // If nothing selected but only 1 unique logo on canvas, use that one
  if(!obj || !obj._mmW){
    const logos = canvas.getObjects().filter(o => o._mmW);
    const uniqueIds = new Set(logos.map(o => o._originalId));
    if(uniqueIds.size === 1 && logos.length > 0){
      obj = logos[0];
      canvas.setActiveObject(obj);
      canvas.renderAll();
    } else {
      toast(t('addLogoFirst'),'warn'); return;
    }
  }
  if(!obj || !obj._mmW){ toast(t('addLogoFirst'),'warn'); return; }

  // Reset any rotation on the sample so the tiler works with the logo's
  // un-rotated native dimensions (the packer will rotate tiles itself).
  obj.set({ originX:'left', originY:'top', angle:0, flipX:false, flipY:false });
  // Recompute mmW/mmH from the current scale + natural width, ignoring
  // whatever getBoundingRect cached for a rotated state.
  const nativeMmW = (obj.width * (obj.scaleX || 1)) / displayPxPerMm;
  const nativeMmH = (obj.height * (obj.scaleY || 1)) / displayPxPerMm;
  obj._mmW = nativeMmW;
  obj._mmH = nativeMmH;
  obj.setCoords();

  state.fillTemplate = {
    originalId: obj._originalId,
    mmW: nativeMmW, mmH: nativeMmH,
    angle: 0,
    name: obj._name,
    naturalW: obj._naturalW, naturalH: obj._naturalH,
    sampleObj: obj,
  };
  tileSheet();
};

function clearFillTiles(){
  const tiles = canvas.getObjects().filter(o=>o._isFillTile);
  tiles.forEach(o=>canvas.remove(o));
}

/* Dense fill layout.
   Enumerates every single-cut partition (horizontal or vertical) of the sheet
   into two rectangular regions, each packed with one orientation of the logo
   (0° or 90°). Also considers single-orientation fills. Returns the densest
   layout found as an array of {x,y,w,h,rotated}. */
function bestLayout(mmW, mmH, gap, sheetW, sheetH){
  const W = sheetW, H = sheetH, g = gap;

  // Pack a rectangular region (offX, offY, regW, regH) with a single
  // orientation. rotated=true → block dims become (mmH, mmW).
  const packRegion = (offX, offY, regW, regH, rotated)=>{
    const bw = rotated ? mmH : mmW;
    const bh = rotated ? mmW : mmH;
    if (bw - 1e-6 > regW || bh - 1e-6 > regH) return [];
    const cols = Math.floor((regW + g) / (bw + g));
    const rows = Math.floor((regH + g) / (bh + g));
    if (cols <= 0 || rows <= 0) return [];
    const out = [];
    for (let r=0; r<rows; r++){
      for (let c=0; c<cols; c++){
        out.push({
          x: offX + c*(bw+g),
          y: offY + r*(bh+g),
          w: bw, h: bh, rotated
        });
      }
    }
    return out;
  };

  let best = [];
  const consider = (placements)=>{
    if (placements.length > best.length) best = placements;
  };

  // Single-orientation fills.
  consider(packRegion(0, 0, W, H, false));
  consider(packRegion(0, 0, W, H, true));

  // Horizontal split: top strip uses orientation A (N rows of it), bottom
  // strip uses orientation B (as many rows as fit).
  for (const rotA of [false, true]) {
    const bhA = rotA ? mmW : mmH;
    if (bhA - 1e-6 > H) continue;
    for (let n = 1; ; n++) {
      const topH = n*bhA + (n-1)*g;
      if (topH - 1e-6 > H) break;
      const topPlacements = packRegion(0, 0, W, topH, rotA);
      if (topPlacements.length === 0) break;
      const remH = H - topH - g;
      for (const rotB of [false, true]) {
        const bottomPlacements = remH > 0 ? packRegion(0, topH + g, W, remH, rotB) : [];
        consider(topPlacements.concat(bottomPlacements));
      }
    }
  }

  // Vertical split: left strip uses orientation A (N cols of it), right strip
  // uses orientation B.
  for (const rotA of [false, true]) {
    const bwA = rotA ? mmH : mmW;
    if (bwA - 1e-6 > W) continue;
    for (let n = 1; ; n++) {
      const leftW = n*bwA + (n-1)*g;
      if (leftW - 1e-6 > W) break;
      const leftPlacements = packRegion(0, 0, leftW, H, rotA);
      if (leftPlacements.length === 0) break;
      const remW = W - leftW - g;
      for (const rotB of [false, true]) {
        const rightPlacements = remW > 0 ? packRegion(leftW + g, 0, remW, H, rotB) : [];
        consider(leftPlacements.concat(rightPlacements));
      }
    }
  }

  return best;
}

function tileSheet(){
  if(!state.fillTemplate){ toast(t('noFillActive'),'warn'); return; }
  const ft = state.fillTemplate;
  const sample = canvas.getObjects().find(o=>o._originalId === ft.originalId && !o._isFillTile);
  if(!sample){ toast(t('logoGone'),'error'); state.fillTemplate = null; return; }
  ft.sampleObj = sample;

  // --- Performance: disable auto-render during batch remove/add ---
  canvas.renderOnAddRemove = false;

  // Clear ALL copies/tiles of this logo — keep OTHER logos intact
  const toRemove = canvas.getObjects().filter(o=>
    o._originalId === ft.originalId
  );
  toRemove.forEach(o=>canvas.remove(o));

  // Force sample to a known orientation (top-left origin, no rotation, no flip)
  sample.set({ originX:'left', originY:'top', angle:0, flipX:false, flipY:false });

  // Use packSpotsSmart which respects existing objects from OTHER logos as obstacles.
  // The sample is temporarily removed so it doesn't block itself.
  // Pass a high count to fill all available space.
  const maxSlots = 999;
  let layout = packSpotsSmart(ft.mmW, ft.mmH, maxSlots);
  if(!layout || layout.length === 0){
    toast(t('sizeTooLarge'),'error');
    state.fillTemplate = null;
    // Re-add the sample so it's not lost
    canvas.add(sample);
    canvas.requestRenderAll();
    return;
  }

  const natW = sample.width;
  const natH = sample.height;

  const placeAt = (target, p)=>{
    // Use the TARGET's own width/height for scale calculation.
    // For SVG groups, tw = SVG coordinate units; for raster PNG clones, tw = pixel width.
    const tw = target.width;
    const th = target.height;
    // _mmW/_mmH = LOGICAL (unrotated) dims. Scales always same formula for 0° and 90°.
    const logicalW = p.rotated ? p.h : p.w;
    const logicalH = p.rotated ? p.w : p.h;
    const sx = (logicalW * displayPxPerMm) / tw;
    const sy = (logicalH * displayPxPerMm) / th;
    target.set({
      originX:'center', originY:'center',
      angle: p.rotated ? _packRotAngle(sample) : 0,
      scaleX: sx, scaleY: sy,
      left: (p.x + p.w/2) * displayPxPerMm,
      top:  (p.y + p.h/2) * displayPxPerMm,
    });
    target._mmLeft = p.x;
    target._mmTop  = p.y;
    target._mmW = logicalW;
    target._mmH = logicalH;
    target.setCoords();
  };

  placeAt(sample, layout[0]);
  canvas.add(sample); // re-add after removal for packing

  // --- Performance: rasterize SVG groups to PNG for fast tiling ---
  const isGroup = sample.type === 'group';
  const rasterScale = 2;
  const rasterW = Math.round(natW * (sample.scaleX || 1) * rasterScale);
  const rasterH = Math.round(natH * (sample.scaleY || 1) * rasterScale);

  const finishTiling = ()=>{
    canvas.renderOnAddRemove = true; // restore after batch
    canvas.requestRenderAll();
    autoExtendIfNeeded();

    // Shrink DTF roll to fit content tightly
    if(SHEET_FORMATS[state.sheetFormat]?.isDTF){
      const contentBottom = getContentBottomMm();
      const shrinkGap = state.gapMm || 0;
      const newH = Math.max(1000, Math.ceil((contentBottom + shrinkGap) / 100) * 100);
      if(newH < state.sheet.h){
        state.sheet.h = newH;
        state.rollLengthM = newH / 1000;
        resizeSheet();
        const inp = document.getElementById('rollLengthInput');
        if(inp) inp.value = state.rollLengthM;
      }
    }

    renderItemList();
    updateInfoBar();
    updateSummary();
    pushUndo();
    const rotCount = layout.filter(p=>p.rotated).length;
    const extra = rotCount === 0 ? '' : ` · ${rotCount} × 90°`;
    toast(`${layout.length} ${t('copies')}${extra}`, 'success');
  };

  const addTilesFromImage = (imgDataUrl)=>{
    let processed = 0;
    const BATCH = 8;
    const addBatch = ()=>{
      const end = Math.min(processed + BATCH, layout.length);
      for(let idx = processed; idx < end; idx++){
        if(idx === 0){ processed++; continue; } // skip sample (already placed)
        const p = layout[idx];
        if(imgDataUrl){
          fabric.Image.fromURL(imgDataUrl, img => {
            if(!img) return;
            img._id = ++idCounter;
            img._originalId = ft.originalId;
            img._name = ft.name;
            img._naturalW = ft.naturalW;
            img._naturalH = ft.naturalH;
            img._isFillTile = true;
            if(sample._hasGradients) img._hasGradients = sample._hasGradients;
            if(sample._vectorOrigin) img._vectorOrigin = sample._vectorOrigin;
            if(sample._pdfPageW) img._pdfPageW = sample._pdfPageW;
            if(sample._pdfPageH) img._pdfPageH = sample._pdfPageH;
            if(sample._embeddedRasterW) img._embeddedRasterW = sample._embeddedRasterW;
            if(sample._embeddedRasterH) img._embeddedRasterH = sample._embeddedRasterH;
            placeAt(img, p);
            attachObjListeners(img);
            canvas.add(img);
          }, { crossOrigin: 'anonymous' });
        }
      }
      processed = end;
      if(processed < layout.length){
        setTimeout(addBatch, 0);
      } else {
        setTimeout(finishTiling, 50);
      }
    };
    addBatch();
  };

  if(isGroup && layout.length > 1){
    // Use sample.toDataURL() — renders exactly as displayed, no mirroring issues
    const savedAngle = sample.angle;
    const savedFlipX = sample.flipX;
    const savedFlipY = sample.flipY;
    sample.set({ angle: 0, flipX: false, flipY: false });
    sample.setCoords();
    const dataUrl = sample.toDataURL({
      format: 'png',
      multiplier: rasterScale,
    });
    sample.set({ angle: savedAngle, flipX: savedFlipX, flipY: savedFlipY });
    sample.setCoords();
    addTilesFromImage(dataUrl);
  } else if(layout.length > 1){
    // Non-group: use JSON serialization (fast for images)
    const sampleJson = sample.toJSON(FABRIC_EXTRA_PROPS);
    let idx = 1;
    const next = ()=>{
      if(idx >= layout.length){ finishTiling(); return; }
      fabric.util.enlivenObjects([sampleJson], ([clone])=>{
        if(!clone){
          // Kloon mislukt (bv. onbereikbare bron) — niet vastlopen met
          // renderOnAddRemove=false, maar netjes afronden met wat er staat.
          console.warn('[GSB] Vel vullen: kloon mislukt, gestopt bij', idx);
          layout = layout.slice(0, idx);
          finishTiling();
          return;
        }
        clone._id = ++idCounter;
        clone._originalId = ft.originalId;
        clone._name = ft.name;
        clone._naturalW = ft.naturalW;
        clone._naturalH = ft.naturalH;
        clone._isFillTile = true;
        delete clone._userGroup;
        // Explicitly preserve vector properties — enlivenObjects may drop custom _ props
        if(sample._hasGradients) clone._hasGradients = sample._hasGradients;
        if(sample._vectorOrigin) clone._vectorOrigin = sample._vectorOrigin;
        if(sample._embeddedRasterW) clone._embeddedRasterW = sample._embeddedRasterW;
        if(sample._embeddedRasterH) clone._embeddedRasterH = sample._embeddedRasterH;
        if(sample._pdfPageW) clone._pdfPageW = sample._pdfPageW;
        if(sample._pdfPageH) clone._pdfPageH = sample._pdfPageH;
        placeAt(clone, layout[idx]);
        attachObjListeners(clone);
        canvas.add(clone);
        idx++;
        next();
      });
    };
    next();
  } else {
    finishTiling();
  }
}

/* =========================================================
   SUMMARY (across all sheet tabs)
   ========================================================= */
function collectAllSheetStats(){
  // Single canvas version: only count current objects on canvas
  const stats = { unique: new Set(), total: 0, used: 0, lowDpi: 0, midDpi: 0, okDpi: 0 };
  const objs = canvas.getObjects();

  objs.forEach(o => {
    if(!o._mmW) return;
    stats.unique.add(o._originalId);
    stats.total++;
    stats.used += o._mmW * o._mmH;
    const dpi = calcEffectiveDpi(o);
    if(!isFinite(dpi)) { stats.okDpi++; return; }
    if(dpi >= 300) stats.okDpi++;
    else if(dpi >= 72) stats.midDpi++;
    else stats.lowDpi++;
  });

  return stats;
}

/* =========================================================
   DUNNE-LIJNEN-CHECK (v2.55)
   ---------------------------------------------------------
   DTF-wit wordt onbetrouwbaar onder ±0,4 mm lijndikte. Per uniek logo:
   render op printformaat, erodeer het alpha-masker met 0,2 mm en meet
   wat er wegvalt ("opening"). Waarschuwen bij >2% van het ontwerp óf
   >3 mm² verloren detail. Cache per (logo, formaat); herberekent dus
   automatisch na schalen. Resultaat in het Samenvatting-blok, klikbaar.
   ========================================================= */
const THIN_LINE_MM   = 0.5;  // praktijkgrens witlaag (op verzoek 0,5 i.p.v. 0,4)
const THIN_PCT_LIMIT = 2.5;  // % dunner dan de drempel; gemeten marge boven de ruis (~2%) van gezonde logo's
// v2.56.6: wit-vlak-waarschuwing uitgezet op verzoek. De wit-METING blijft staan
// (die stuurt ook de dunne-lijnen-meting); alleen de melding aan de gebruiker
// vervalt. Op true zetten brengt de waarschuwing terug.
const WHITE_AREA_WARN = false;
// NB: geen absolute mm²-grens — randruis schaalt met de omtrek en zou
// grote logo's altijd onterecht vlaggen (gemeten: 26 mm² pure randruis
// op een gezond logo van 12,5 cm)
const THIN_MAX_PX    = 1400; // rendercap — hoog genoeg voor een zuivere 0,2mm-erosieradius
const _thinCache = new Map();   // oid → { key, risk:{pct,mm2}|null }
let _thinQueue = [];
let _thinBusy = false;

function _thinErodeOrDilate(m, w, h, r, erode){
  // separabel; erode=true → minimum, anders maximum
  const t = new Uint8Array(w*h), o = new Uint8Array(w*h);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    let v = erode ? 1 : 0;
    for(let d=-r; d<=r; d++){
      const nx = x+d;
      const px = (nx<0||nx>=w) ? 0 : m[y*w+nx];
      if(erode){ if(!px){ v=0; break; } } else if(px){ v=1; break; }
    }
    t[y*w+x]=v;
  }
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    let v = erode ? 1 : 0;
    for(let d=-r; d<=r; d++){
      const ny = y+d;
      const px = (ny<0||ny>=h) ? 0 : t[ny*w+x];
      if(erode){ if(!px){ v=0; break; } } else if(px){ v=1; break; }
    }
    o[y*w+x]=v;
  }
  return o;
}

function _thinCheckObject(sample){
  try{
    const mmW = sample._mmW || 1;
    const dispW = Math.max(sample.width * (sample.scaleX||1), 1);
    // Renderresolutie afgestemd op een EXACTE erosieradius: bij 10 px/mm is
    // 0,2 mm precies 2 px, zodat de drempel exact 0,4 mm is. Afronding van
    // de radius op andere resoluties verschoof de drempel naar 0,34–0,47 mm
    // en gaf gemiste én valse waarschuwingen. Grote logo's (>220 mm) meten
    // op 5 px/mm met radius 1 (zelfde exacte drempel).
    // 0,25 mm radius exact in hele pixels: 8 px/mm → r=2 (drempel exact 0,5 mm)
    let wantPxPerMm = 8, rWant = 2;
    if(mmW * 8 > 2200){ wantPxPerMm = 4; rWant = 1; }
    const targetPx = Math.round(mmW * wantPxPerMm);
    const mult = targetPx / dispW;
    const cnv = sample.toCanvasElement({ multiplier: Math.max(0.05, Math.min(mult, 12)) });
    const w = cnv.width, h = cnv.height;
    if(!w || !h) return null;
    const pxPerMm = w / mmW;
    const r = rWant;
    const px = cnv.getContext('2d').getImageData(0,0,w,h).data;
    const m = new Uint8Array(w*h);       // alle inkt
    const mc = new Uint8Array(w*h);      // alleen gekleurde inkt (zonder puur wit)
    let total = 0, totalC = 0, witPx = 0;
    for(let i=0;i<w*h;i++){
      if(px[i*4+3] > 40){
        m[i]=1; total++;
        const isWit = px[i*4] > 245 && px[i*4+1] > 245 && px[i*4+2] > 245;
        if(isWit) witPx++;
        else { mc[i]=1; totalC++; }
      }
    }
    if(!total) return null;
    // Wit-vlak-detectie: geverfd wit is bij DTF échte inkt (witte onderlaag
    // + witte toplaag). Een groot puur-wit vlak in een aangeleverd bestand
    // is vrijwel altijd een vergeten achtergrond — en maskeert bovendien de
    // dunne-lijnen-meting omdat alles er in het masker aan vastkleeft.
    const witFrac = witPx / total;
    function opening(mask, tot){
      if(!tot) return 0;
      const er = _thinErodeOrDilate(mask, w, h, r, true);
      const op = _thinErodeOrDilate(er, w, h, r, false);
      let kept = 0;
      for(let i=0;i<w*h;i++) if(op[i] && mask[i]) kept++;
      return (tot - kept) / tot * 100;
    }
    // meet op ALLE inkt én op alleen-kleur: een wit vlak achter dunne
    // gekleurde details mag die details niet onzichtbaar maken voor de check
    const pctAll = opening(m, total);
    // Kleur-meting (v2.56.2): dunne gekleurde details tellen alleen mee als
    // ze VRIJSTAAND zijn. Details die op dekkend geverfd wit liggen (bewust
    // wit achtervlak, zoals GoGrip) worden volledig gedragen door de witte
    // onderlaag — de choke van de witlaag speelt daar niet, dus geen risico.
    // Semi-transparant wit (zoals het SR-bestand) is géén dekkende drager
    // en telt niet als dekking — die bestanden blijven dus waarschuwen.
    let pctKleur = 0;
    if(totalC > total * 0.05){
      const erC = _thinErodeOrDilate(mc, w, h, r, true);
      const opC = _thinErodeOrDilate(erC, w, h, r, false);
      const mw = new Uint8Array(w*h); // dekkend wit ink
      let anyWit = false;
      for(let i=0;i<w*h;i++){
        if(px[i*4+3] > 200 && px[i*4] > 245 && px[i*4+1] > 245 && px[i*4+2] > 245){ mw[i]=1; anyWit = true; }
      }
      // iets uitdijen zodat details óp (de rand van) het witte vlak als gedekt tellen
      const mwDil = anyWit ? _thinErodeOrDilate(mw, w, h, r, false) : mw;
      let lostVrij = 0;
      for(let i=0;i<w*h;i++) if(mc[i] && !opC[i] && !mwDil[i]) lostVrij++;
      pctKleur = lostVrij / totalC * 100;
    }
    const pct = Math.max(pctAll, pctKleur);
    const risk = pct > THIN_PCT_LIMIT ? { pct } : null;
    const whiteArea = (WHITE_AREA_WARN && witFrac > 0.25) ? { pct: witFrac * 100 } : null;
    return (risk || whiteArea) ? { thin: risk, white: whiteArea } : null;
  }catch(e){ console.warn('[GSB] dunne-lijnen-check mislukt:', e); return null; }
}

function _thinProcessQueue(){
  if(_thinBusy) return;
  const job = _thinQueue.shift();
  if(!job) { _renderThinWarnings(); return; }
  _thinBusy = true;
  setTimeout(()=>{
    const risk = _thinCheckObject(job.sample);
    _thinCache.set(job.oid, { key: job.key, risk });
    _thinBusy = false;
    _thinProcessQueue();
  }, 30);
}

let _thinDebounce = null;
function _scheduleThinChecks(){
  // debounce: meet pas als het canvas tot rust is gekomen — een meting
  // tijdens plaatsen/slepen geeft een halfklare weergave en dus valse
  // waarschuwingen
  clearTimeout(_thinDebounce);
  _thinDebounce = setTimeout(_runThinChecks, 1200);
}
function _runThinChecks(){
  const seen = new Set();
  canvas.getObjects().forEach(o=>{
    if(!o._mmW) return;
    const oid = o._originalId ?? o._id;
    if(seen.has(oid)) return;
    seen.add(oid);
    const key = Math.round((o._mmW||0) * 5) + ':' + (o._recolored?1:0) + ':' + (o._rasterEdited?1:0);
    const c = _thinCache.get(oid);
    if(c && c.key === key) return;
    if(!_thinQueue.some(j=>j.oid===oid)) _thinQueue.push({ oid, key, sample: o });
  });
  // cache opschonen voor verwijderde logo's
  for(const oid of [..._thinCache.keys()]) if(!seen.has(oid)) _thinCache.delete(oid);
  _thinProcessQueue();
}
/* v2.56.4: waarschuwingen worden per soort gegroepeerd — bij 30 logo's met
   wit krijg je één melding i.p.v. 30. Wegklikken geldt voor de rest van de
   sessie (per soort). */
const _warnDismissed = { thin:false, white:false };
const _warnExpanded  = { thin:false, white:false };

function _selectLogoById(oid){
  const target = canvas.getObjects().find(o=>(o._originalId ?? o._id) == oid);
  if(!target) return;
  canvas.setActiveObject(target);
  state.selectedId = target._id;
  canvas.requestRenderAll();
  renderSelectedPanel();
  renderItemList();
}

function _renderThinWarnings(){
  const el = document.getElementById('sumThinWarn');
  if(!el) return;
  const groups = new Map();
  canvas.getObjects().forEach(o=>{
    if(!o._mmW) return;
    const oid = o._originalId ?? o._id;
    if(!groups.has(oid)) groups.set(oid, o);
  });
  const byType = { thin: [], white: [] };
  for(const [oid, sample] of groups){
    const c = _thinCache.get(oid);
    if(!c || !c.risk) continue;
    const name = sample._name || 'logo';
    if(c.risk.thin)  byType.thin.push({ oid, name });
    if(c.risk.white) byType.white.push({ oid, name });
  }
  const types = ['thin','white'].filter(k => byType[k].length && !_warnDismissed[k]);
  if(!types.length){ el.style.display='none'; el.innerHTML=''; return; }
  el.style.display='';

  el.innerHTML = types.map(k=>{
    const list = byType[k];
    const single = list.length === 1;
    const body = single
      ? `${t('thinWarnPrefix')} <strong>${escapeHtml(list[0].name)}</strong> ${t(k==='thin' ? 'thinWarnSuffix' : 'whiteWarnSuffix')}`
      : `${t('thinWarnPrefix')} <strong>${t(k==='thin' ? 'warnGroupThinPrefix' : 'warnGroupWhitePrefix', list.length)}</strong> ${t(k==='thin' ? 'warnGroupThinSuffix' : 'warnGroupWhiteSuffix')}`;
    const head = single
      ? `<button type="button" class="warn-text warn-link" data-oid="${list[0].oid}">⚠ ${body}</button>`
      : `<span class="warn-text">⚠ ${body}</span>`;
    const toggle = single ? '' :
      `<button type="button" class="warn-toggle" data-toggle="${k}">${_warnExpanded[k] ? t('warnHideList') : t('warnShowList')} (${list.length})</button>`;
    const sub = (!single && _warnExpanded[k])
      ? `<div class="warn-list">${list.map(w=>`<button type="button" class="warn-item" data-oid="${w.oid}">${escapeHtml(w.name)}</button>`).join('')}</div>`
      : '';
    return `<div class="warn-group">
      <div class="warn-head">${head}<button type="button" class="warn-close" data-dismiss="${k}" title="${t('warnDismiss')}" aria-label="${t('warnDismiss')}">×</button></div>
      ${toggle}${sub}
    </div>`;
  }).join('');

  el.querySelectorAll('[data-dismiss]').forEach(btn=>{
    btn.onclick = ()=>{ _warnDismissed[btn.dataset.dismiss] = true; _renderThinWarnings(); };
  });
  el.querySelectorAll('[data-toggle]').forEach(btn=>{
    btn.onclick = ()=>{ const k = btn.dataset.toggle; _warnExpanded[k] = !_warnExpanded[k]; _renderThinWarnings(); };
  });
  el.querySelectorAll('[data-oid]').forEach(btn=>{
    btn.onclick = ()=> _selectLogoById(btn.dataset.oid);
  });
}

/* ── Prijsindicatie (v2.63.0) ──
   Staffelprijzen Premium DTF Transfer 55 x 100 cm, excl. btw, per meter.
   Bron: https://www.transferpersshop.nl/premium-dtf-transfer-55-x-100-cm
   (tabel "Staffel - Vanaf aantal meters", gelezen 17-11-2026).
   Bij wijziging van de webshopprijzen: alleen deze tabel aanpassen. */
const PRICE_TIERS_EXCL = [
  { fromM: 1,  perM: 16.95 },
  { fromM: 10, perM: 14.50 },
  { fromM: 30, perM: 12.50 },
];
const PRICE_VAT = 0.21;

function priceForMeters(meters){
  const m = Math.max(1, Math.round(meters));
  let tier = PRICE_TIERS_EXCL[0];
  PRICE_TIERS_EXCL.forEach(tr => { if(m >= tr.fromM) tier = tr; });
  const next = PRICE_TIERS_EXCL.find(tr => tr.fromM > m) || null;
  const exCents = Math.round(m * tier.perM * 100);
  const incCents = Math.round(exCents * (1 + PRICE_VAT));
  return { meters: m, perM: tier.perM, exCents, incCents, next };
}
/* Bedragen zonder euroteken (v2.64.0): het blok heet al "Prijsindicatie" */
function formatEur(v){
  try{
    return new Intl.NumberFormat(state.lang === 'en' ? 'en-GB' : 'nl-NL', { minimumFractionDigits:2, maximumFractionDigits:2 }).format(v);
  }catch(e){ return v.toFixed(2); }
}
function updatePriceRows(){
  const wrap = document.getElementById('sumPriceBlock');
  if(!wrap) return;
  const fmt = SHEET_FORMATS[state.sheetFormat];
  // Alleen voor de standaard DTF-rol van 55 cm is een webshopprijs bekend
  if(!(fmt && fmt.isDTF && state.sheetFormat === 'dtf55')){ wrap.style.display = 'none'; return; }
  wrap.style.display = '';
  const pr = priceForMeters(state.rollLengthM);
  document.getElementById('sumPricePerM').textContent = formatEur(pr.perM);
  document.getElementById('sumPriceEx').textContent  = formatEur(pr.exCents / 100);
  document.getElementById('sumPriceInc').textContent = formatEur(pr.incCents / 100);
  const hint = document.getElementById('sumPriceHint');
  if(hint){
    if(pr.next){
      hint.textContent = t('sumPriceHint', pr.next.fromM - pr.meters, formatEur(pr.next.perM));
      hint.style.display = '';
    } else { hint.textContent = ''; hint.style.display = 'none'; }
  }
}

function updateSummary(){
  const s = collectAllSheetStats();
  document.getElementById('sumUnique').textContent = s.unique.size;
  document.getElementById('sumTotal').textContent  = s.total;
  const sheetArea = state.sheet.w * state.sheet.h;
  const pct = sheetArea ? Math.round((s.used / sheetArea) * 100) : 0;
  document.getElementById('sumUsage').textContent  = pct + '%';
  let dpiTxt;
  if(s.total === 0) dpiTxt = '—';
  else if(s.lowDpi > 0) dpiTxt = `⚠️ ${s.lowDpi} laag`;
  else if(s.midDpi > 0) dpiTxt = `⚠ ${s.midDpi} matig`;
  else dpiTxt = `✓ 300+`;
  document.getElementById('sumDpi').textContent = dpiTxt;
  _scheduleThinChecks();

  const isDTF = SHEET_FORMATS[state.sheetFormat]?.isDTF;
  const sumLengthEl = document.getElementById('sumLength');
  if(isDTF){
    sumLengthEl.textContent = state.rollLengthM + 'm';
  } else {
    const fmt = SHEET_FORMATS[state.sheetFormat];
    sumLengthEl.textContent = fmt ? fmt.label : '—';
  }
  updatePriceRows();
}

/* =========================================================
   PDF EXPORT (multi-page for multi-sheet 55x100)
   ========================================================= */
const exportBtn = document.getElementById('exportBtn');

async function runPdfExport(withBackground = false){
  /* -------------------------------------------------------
     VECTOR-FIRST PDF EXPORT
     Primary engine: pdf-lib (creates final PDF)
     SVG track:      jsPDF + svg2pdf.js → intermediate PDF → embed in pdf-lib
     AI/PDF track:   original ArrayBuffer → embed in pdf-lib
     Raster track:   fabric clone → canvas PNG → embed in pdf-lib
     Canvas is NEVER used as export source for vector input.
     ------------------------------------------------------- */
  const canvasObjs = canvas.getObjects().filter(o => o._mmW != null);
  if(canvasObjs.length === 0){ toast(t('addLogoFirst'),'warn'); return; }

  // Low DPI warning
  let lowDpiCount = 0;
  canvasObjs.forEach(o => { const d = calcEffectiveDpi(o); if(isFinite(d) && d < 300) lowDpiCount++; });
  if(lowDpiCount > 0){
    const ok = await confirmModal(t('lowResFound'), `${lowDpiCount} ${t('lowResBody')}`, {okLabel:t('lowResOk')});
    if(!ok) return;
  }

  // Logo's die uit verhouding staan (v2.66.8): niet stil vervormd drukken.
  const ratioOff = _ratioOffLogos();
  if(ratioOff.length > 0){
    const names = ratioOff.slice(0, 5).map(l => `${l.name} (${(l.mmW/10).toFixed(1)} × ${(l.mmH/10).toFixed(1)} cm)`).join(', ')
      + (ratioOff.length > 5 ? ` +${ratioOff.length - 5}` : '');
    const ok = await confirmModal(t('ratioOffFound'), `${t('ratioOffBody', ratioOff.length)} ${names}. ${t('ratioOffHint')}`, {okLabel:t('lowResOk')});
    if(!ok) return;
  }

  showPdfProgress(true);
  await new Promise(r => setTimeout(r, 400));

  // Trim height to content
  const contentBottomMm = getContentBottomMm();
  const exportGap = state.gapMm || 0;
  const trimmedH = Math.min(state.sheet.h, Math.ceil(contentBottomMm + exportGap));
  const sheetW = state.sheet.w;

  // Conversion constants
  const MM_TO_PT = 72 / 25.4;          // 1 mm = 2.8346… pt
  const RASTER_DPI = 300;
  const RASTER_PX_PER_MM = RASTER_DPI / 25.4;  // ~11.81 px/mm

  const yieldFrame = ()=> new Promise(r => setTimeout(r, 0));

  try {
    updatePdfProgress(1, 1);

    // --- Library detection ---
    const hasPdfLib = typeof window.PDFLib !== 'undefined' && typeof window.PDFLib.PDFDocument !== 'undefined';
    if(!hasPdfLib) throw new Error('pdf-lib niet geladen — kan geen PDF maken');

    const { PDFDocument, rgb } = window.PDFLib;

    // Detect svg2pdf.js availability — it may register as:
    //  (a) jsPDF plugin: new jsPDF().svg() exists, OR
    //  (b) window.svg2pdf global (function or object with .default)
    const hasJsPDF = typeof window.jspdf !== 'undefined' && typeof window.jspdf.jsPDF === 'function';
    let hasSvg2pdf = false;
    if(hasJsPDF){
      try {
        const probe = new window.jspdf.jsPDF({ unit:'mm', format:[10,10] });
        if(typeof probe.svg === 'function') hasSvg2pdf = true;
      } catch(_){}
    }
    if(!hasSvg2pdf){
      hasSvg2pdf = (typeof window.svg2pdf === 'function') ||
                   (typeof window.svg2pdf === 'object' && window.svg2pdf !== null &&
                    typeof (window.svg2pdf.default || window.svg2pdf.svg2pdf) === 'function');
    }

    const canDoSvgVector = hasSvg2pdf && hasJsPDF;
    console.log('[GSB Export] hasPdfLib:', hasPdfLib, '| hasSvg2pdf:', hasSvg2pdf,
                '| hasJsPDF:', hasJsPDF, '| canDoSvgVector:', canDoSvgVector);

    // --- Create final pdf-lib document ---
    const finalDoc = await PDFDocument.create();
    const sheetWPt = sheetW * MM_TO_PT;
    const sheetHPt = trimmedH * MM_TO_PT;

    // Detect if this is a fixed-format sheet (A3/A4/A5) for proof with footer
    const fmtDef = SHEET_FORMATS[state.sheetFormat];
    const isFixedSheet = fmtDef && !fmtDef.isDTF;

    // Footer SVG natural dimensions (viewBox 992.13 × 128.18 pt)
    const FOOTER_NATURAL_W_PT = 992.13;
    const FOOTER_NATURAL_H_PT = 128.18;
    const PAGE_W_MM = 350; // page width for A3/A4/A5 proofs
    const TOP_PAD_MM = 15;  // space above sheet (for format label)
    const GAP_MM = 10;      // gap between sheet bottom and footer
    const BTM_PAD_MM = 0;   // footer flush to bottom edge
    const FOOTER_H_MM = FOOTER_NATURAL_H_PT / MM_TO_PT; // ~45.2mm

    // For all proof types: page includes footer at bottom
    // For A3/A4/A5: page = 350mm wide, sheet = full format height, centered
    // For DTF: page = sheet width, footer scaled to match
    // For normal export: page = sheet size, no background
    const proofSheetHMm = (withBackground && isFixedSheet) ? fmtDef.h : trimmedH;
    const proofSheetHPt = proofSheetHMm * MM_TO_PT;
    let pageWPt, pageHPt, offsetXPt = 0, offsetYPt = 0;
    // Footer height scales with page width (preserving aspect ratio)
    let actualFooterHMm = FOOTER_H_MM; // default at 350mm width
    let proofInfo = null, proofInfoHMm = 0;
    if(withBackground){
      if(isFixedSheet){
        pageWPt = PAGE_W_MM * MM_TO_PT;
      } else {
        pageWPt = sheetWPt;
        // Scale footer height proportionally to page width
        actualFooterHMm = FOOTER_H_MM * (sheetW / PAGE_W_MM);
      }
      // Admin-only: transfer type + kleuren boven de footer (v2.60.0)
      proofInfo = await gsbBuildProofInfo(isFixedSheet ? PAGE_W_MM : sheetW);
      proofInfoHMm = proofInfo ? proofInfo.hMm : 0;
      const pageHMm = TOP_PAD_MM + proofSheetHMm + GAP_MM + actualFooterHMm + proofInfoHMm + BTM_PAD_MM;
      pageHPt = pageHMm * MM_TO_PT;
      // Center the sheet horizontally (only matters for A3/A4/A5)
      offsetXPt = (pageWPt - sheetWPt) / 2;
      // Sheet bottom Y in PDF coords (Y=0 at bottom)
      const sheetBottomMm = BTM_PAD_MM + actualFooterHMm + proofInfoHMm + GAP_MM;
      // offsetYPt: used in drawAtTile to shift tiles from sheet-relative to page coords
      // drawAtTile computes: yPt = pageHPt - (mmTop + mmH) * MM_TO_PT - offsetYPt
      // When mmTop=0, tile should align to TOP of the content area.
      // So: offsetYPt = pageHPt - proofSheetHPt - sheetBottomMm * MM_TO_PT (= TOP_PAD_MM * MM_TO_PT)
      offsetYPt = pageHPt - proofSheetHPt - sheetBottomMm * MM_TO_PT;
    } else {
      pageWPt = sheetWPt;
      pageHPt = sheetHPt;
    }
    const page = finalDoc.addPage([pageWPt, pageHPt]);

    // --- Optional proof background ---
    if(withBackground){
      // Light gray background (full page, all proof types)
      page.drawRectangle({ x: 0, y: 0, width: pageWPt, height: pageHPt,
        color: rgb(229/255, 231/255, 235/255) });

      if(isFixedSheet){
        // Sheet border — always shows full format (A3/A4/A5), not trimmed content
        const sheetBottomPt = (BTM_PAD_MM + FOOTER_H_MM + proofInfoHMm + GAP_MM) * MM_TO_PT;
        const borderColor = rgb(0.4, 0.4, 0.4);
        page.drawRectangle({
          x: offsetXPt, y: sheetBottomPt,
          width: sheetWPt, height: proofSheetHPt,
          borderColor, borderWidth: 0.5,
        });

        // Format label above the sheet border
        const labelBold = await finalDoc.embedFont(window.PDFLib.StandardFonts.HelveticaBold);
        const label = fmtDef.label + '  (' + sheetW + ' × ' + fmtDef.h + ' mm)';
        const labelSize = 11;
        const labelW = labelBold.widthOfTextAtSize(label, labelSize);
        page.drawText(label, {
          x: offsetXPt + (sheetWPt - labelW) / 2,
          y: sheetBottomPt + proofSheetHPt + 5,
          size: labelSize,
          font: labelBold,
          color: rgb(0.3, 0.3, 0.3),
        });

      }

      // Footer SVG at the bottom — for ALL proof types (A3/A4/A5 + DTF)
      try {
        const ftImg = new Image();
        const ftLoadP = new Promise((res, rej) => { ftImg.onload = res; ftImg.onerror = rej; });
        ftImg.src = PROOF_FOOTER_DATA_URI; // inline base64 — no fetch needed
        await ftLoadP;
        // Rasterize at 150 DPI (use natural SVG proportions for raster)
        const ftPxW = Math.round(PAGE_W_MM * 150 / 25.4);
        const ftPxH = Math.round(FOOTER_H_MM * 150 / 25.4);
        const ftCanvas = document.createElement('canvas');
        ftCanvas.width = ftPxW; ftCanvas.height = ftPxH;
        const ftCtx = ftCanvas.getContext('2d');
        ftCtx.drawImage(ftImg, 0, 0, ftPxW, ftPxH);
        // Eigen drukproef-logo (printer/admin) vervangt het TPS-logo linksin
        try {
          // Altijd vers uit de database — voorkomt dat een oude sessie-kopie
          // het vorige logo blijft tonen na een wissel
          const customLogo = (window.gsAuth && gsAuth.getProofLogoFresh)
            ? await gsAuth.getProofLogoFresh()
            : ((window.gsAuth && gsAuth.profile && gsAuth.profile.proof_logo) || null);
          if(customLogo){
            const li = new Image();
            await new Promise((res, rej) => { li.onload = res; li.onerror = rej; li.src = customLogo; });
            // Rechterdeel = het witte TPS-logo — dat vak overschilderen (zwart,
            // zelfde kleur als de footer) en het eigen logo daar gecentreerd plaatsen
            const areaW = ftPxW * 0.34, pad = ftPxH * 0.14;
            const x0 = ftPxW - areaW;
            ftCtx.fillStyle = '#000';
            ftCtx.fillRect(x0, 0, areaW, ftPxH);
            const mw = areaW - pad * 2, mh = ftPxH - pad * 2;
            const sc = Math.min(mw / li.width, mh / li.height);
            const dw = li.width * sc, dh = li.height * sc;
            ftCtx.drawImage(li, x0 + pad + (mw - dw) / 2, pad + (mh - dh) / 2, dw, dh);
            console.log('[GSB Export] Custom proof logo toegepast in footer');
          }
        } catch(clErr){ console.warn('[GSB Export] Custom proof logo mislukt:', clErr); }
        const ftDataUrl = ftCanvas.toDataURL('image/png');
        const ftBase64 = ftDataUrl.split(',')[1];
        const ftBin = atob(ftBase64);
        const ftBytes = new Uint8Array(ftBin.length);
        for(let i = 0; i < ftBin.length; i++) ftBytes[i] = ftBin.charCodeAt(i);
        const embeddedFt = await finalDoc.embedPng(ftBytes);
        const footerHPt = actualFooterHMm * MM_TO_PT;
        const footerYPt = BTM_PAD_MM * MM_TO_PT;
        page.drawImage(embeddedFt, { x: 0, y: footerYPt, width: pageWPt, height: footerHPt });
        if(proofInfo){
          const infoBin = atob(proofInfo.canvas.toDataURL('image/png').split(',')[1]);
          const infoBytes = new Uint8Array(infoBin.length);
          for(let i = 0; i < infoBin.length; i++) infoBytes[i] = infoBin.charCodeAt(i);
          const embeddedInfo = await finalDoc.embedPng(infoBytes);
          page.drawImage(embeddedInfo, { x: 0, y: footerYPt + footerHPt, width: pageWPt, height: proofInfoHMm * MM_TO_PT });
        }
        console.log('[GSB Export] Footer embedded at bottom of proof (' + ftPxW + '×' + ftPxH + 'px)');
      } catch(ftErr){
        console.error('[GSB Export] Could not embed proof footer:', ftErr);
      }
    }

    // --- Collect objects grouped by originalId ---
    const liveObjs = canvas.getObjects().filter(o => o._mmW != null);
    const uniqueLogos = new Map(); // oid → { sample, tiles: [] }
    for(const o of liveObjs){
      const oid = o._originalId || o._id;
      if(!uniqueLogos.has(oid)){
        uniqueLogos.set(oid, { sample: o, tiles: [] });
      } else {
        // Prefer a sample with _recolored/_rasterEdited flag — it reflects
        // edits (kleur, outline). Also prefer group (SVG) over image for
        // higher-fidelity vector export when nothing was edited.
        const cur = uniqueLogos.get(oid).sample;
        const curEdited = cur._recolored || cur._rasterEdited;
        const oEdited = o._recolored || o._rasterEdited;
        if(!curEdited && oEdited){
          uniqueLogos.get(oid).sample = o;
        } else if(!curEdited && !oEdited && cur.type !== 'group' && o.type === 'group'){
          uniqueLogos.get(oid).sample = o;
        }
      }
      uniqueLogos.get(oid).tiles.push({
        mmLeft: o._mmLeft, mmTop: o._mmTop,
        mmW: o._mmW, mmH: o._mmH,
        angle: o.angle || 0,
      });
    }

    // --- Classify into three tracks ---
    // Track 1: SVG vector (svg2pdf.js) — for pure SVG uploads with _svgSource
    // Track 2: PDF embed (pdf-lib embedPdf) — for AI/PDF uploads with pdfSourceBuffers entry
    //          Preserves 100% of original vector content including gradients, patterns, text.
    // Track 3: Raster (300 DPI PNG) — for images and anything else
    const vectorSvgIds = new Set();
    const pdfEmbedIds = new Set();
    const rasterIds = new Set();

    for(const [oid, grp] of uniqueLogos){
      const s = grp.sample;

      // PRIORITY: If the logo has _svgSource AND svg2pdf support, ALWAYS use Track 1.
      // _svgSource is the auto-cropped SVG — it has exactly the right content area
      // without artboard whitespace. This is true for:
      //   - Pure SVG uploads
      //   - AI/PDF PATH A (pdfToSvg → autoCropSvg, no gradients)
      //   - Recolored AI/PDF logos
      // Track 2 (embedPdf) embeds the ORIGINAL uncropped PDF page, which causes
      // squished logos when the artboard is larger than the content.
      // _rasterEdited: edits (outline/kleur/upscale) live only in the pixels —
      // stale SVG sources or original PDF buffers must NOT be used for export.
      const sSvgSrc = s._rasterEdited ? null : getSvgSource(s);
      if(canDoSvgVector && sSvgSrc && !s._embeddedRasterW){
        vectorSvgIds.add(oid);
      } else if(pdfSourceBuffers.has(oid) && !s._recolored && !s._rasterEdited && !sSvgSrc && !s._pdfHasLayers){
        // AI/PDF PATH B: gradient logo, no _svgSource available.
        // embedPdf is the only way to preserve gradient/pattern fidelity.
        // Check if content is significantly smaller than artboard → fall back to raster.
        let useRaster = false;
        if(s._pdfPageW && s._pdfPageH){
          const refTile = grp.tiles.find(t => Math.abs(t.angle % 360) <= 0.1) || grp.tiles[0];
          if(refTile){
            const swp = isDimSwapped(refTile.angle);
            const contentMmW = swp ? refTile.mmH : refTile.mmW;
            const contentMmH = swp ? refTile.mmW : refTile.mmH;
            const artboardMmW = s._pdfPageW * 25.4 / 72;
            const artboardMmH = s._pdfPageH * 25.4 / 72;
            if(contentMmW < artboardMmW * 0.8 || contentMmH < artboardMmH * 0.8){
              if(s._pdfCropBox){
                console.log(`[GSB Export] ${s._name||oid}: artboard >> content, maar cropbox bekend → Track 2 (bijgesneden vector-embed)`);
              } else {
                useRaster = true;
                console.log(`[GSB Export] ${s._name||oid}: gradient PDF, artboard >> content → Track 3 (raster)`);
              }
            }
          }
        }
        if(useRaster) rasterIds.add(oid);
        else pdfEmbedIds.add(oid);
      } else {
        rasterIds.add(oid);
      }
    }
    console.log(`[GSB Export] Classification: ${vectorSvgIds.size} SVG vector, ${pdfEmbedIds.size} PDF embed (lossless), ${rasterIds.size} raster`);

    // Log CMYK metadata availability
    let cmykCount = 0;
    for(const [oid, grp] of uniqueLogos){
      const s = grp.sample;
      if(s._textParams && (s._textParams.cmykFill || s._textParams.cmykStroke)){
        cmykCount++;
        console.log(`[GSB Export] CMYK data: text "${s._name||oid}" fill:`, s._textParams.cmykFill, 'stroke:', s._textParams.cmykStroke);
      }
      if(s._cmykColorMap && Object.keys(s._cmykColorMap).length > 0){
        cmykCount++;
        console.log(`[GSB Export] CMYK data: logo "${s._name||oid}" colorMap:`, s._cmykColorMap);
      }
    }
    if(cmykCount > 0) console.log(`[GSB Export] ${cmykCount} object(s) met CMYK metadata gevonden`);

    // --- Helper: call svg2pdf with correct API ---
    async function callSvg2pdf(svgEl, targetJsPdf, opts){
      if(typeof targetJsPdf.svg === 'function')
        return await targetJsPdf.svg(svgEl, opts);
      if(typeof window.svg2pdf === 'function')
        return await window.svg2pdf(svgEl, targetJsPdf, opts);
      if(window.svg2pdf && typeof window.svg2pdf.default === 'function')
        return await window.svg2pdf.default(svgEl, targetJsPdf, opts);
      if(window.svg2pdf && typeof window.svg2pdf.svg2pdf === 'function')
        return await window.svg2pdf.svg2pdf(svgEl, targetJsPdf, opts);
      throw new Error('svg2pdf not available');
    }

    // --- Helper: rasterize a fabric object to PNG ArrayBuffer at 300 DPI ---
    async function rasterizeLogo(sample, mmW, mmH){
      const pxW = Math.round(mmW * RASTER_PX_PER_MM);
      const pxH = Math.round(mmH * RASTER_PX_PER_MM);
      const tmpEl = document.createElement('canvas');
      tmpEl.width = pxW; tmpEl.height = pxH;
      const tmpFab = new fabric.StaticCanvas(tmpEl, {
        width: pxW, height: pxH, backgroundColor: null, enableRetinaScaling: false,
      });
      const clone = await new Promise(res => sample.clone(res, FABRIC_EXTRA_PROPS));
      clone.set({
        originX:'center', originY:'center',
        left: pxW/2, top: pxH/2,
        scaleX: pxW / clone.width,
        scaleY: pxH / clone.height,
        angle: 0,
      });
      clone.setCoords();
      tmpFab.add(clone);
      tmpFab.renderAll();
      // Get PNG as ArrayBuffer
      const dataUrl = tmpEl.toDataURL('image/png');
      tmpFab.dispose();
      // Convert data URL to Uint8Array
      const base64 = dataUrl.split(',')[1];
      const binStr = atob(base64);
      const bytes = new Uint8Array(binStr.length);
      for(let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
      return bytes;
    }

    // --- Helper: does this angle swap bounding-box dimensions? ---
    // Only 90° and 270° swap width↔height. 0° and 180° do NOT.
    function isDimSwapped(angle){
      const a = ((angle % 360) + 360) % 360;
      return (a > 45 && a < 135) || (a > 225 && a < 315);
    }

    // --- Helper: draw embedded content at tile position, handling rotation ---
    function drawAtTile(embeddedObj, tile, isPage){
      const angle = ((tile.angle % 360) + 360) % 360;
      const hasRotation = angle > 0.1 && angle < 359.9;
      // _mmW/_mmH are ALWAYS LOGICAL (unrotated) dimensions.
      // Source = logical = what pdf-lib should draw at (no swap).
      const srcWPt = tile.mmW * MM_TO_PT;
      const srcHPt = tile.mmH * MM_TO_PT;
      // Visual bounding box (after rotation) — swap when rotated
      const vis = _visMm(tile.mmW, tile.mmH, angle);   // v2.66.8: klopt bij elke hoek
      const bboxWPt = vis.w * MM_TO_PT;
      const bboxHPt = vis.h * MM_TO_PT;

      if(!hasRotation){
        // 0°: draw directly at bounding box position
        const xPt = tile.mmLeft * MM_TO_PT + offsetXPt;
        const yPt = pageHPt - (tile.mmTop + tile.mmH) * MM_TO_PT - offsetYPt;
        const drawOpts = { x: xPt, y: yPt, width: bboxWPt, height: bboxHPt };
        if(isPage) page.drawPage(embeddedObj, drawOpts);
        else page.drawImage(embeddedObj, drawOpts);
      } else {
        // Any rotation: use affine transform around bounding-box center
        const cx = tile.mmLeft * MM_TO_PT + bboxWPt / 2 + offsetXPt;
        const cy = pageHPt - (tile.mmTop * MM_TO_PT + bboxHPt / 2) - offsetYPt;

        const rad = -(angle * Math.PI / 180);
        const cos = Math.cos(rad), sin = Math.sin(rad);

        page.pushOperators(
          window.PDFLib.pushGraphicsState(),
          window.PDFLib.concatTransformationMatrix(
            cos, sin, -sin, cos,
            cx - cos*cx + sin*cy,
            cy - sin*cx - cos*cy
          ),
        );
        // Draw at source's natural dims, centered on the bounding-box center
        const drawOpts = { x: cx - srcWPt/2, y: cy - srcHPt/2, width: srcWPt, height: srcHPt };
        if(isPage) page.drawPage(embeddedObj, drawOpts);
        else page.drawImage(embeddedObj, drawOpts);
        page.pushOperators(window.PDFLib.popGraphicsState());
      }
    }

    let vectorOk = 0, vectorFail = 0;

    // ===========================================================
    // TRACK 1: SVG VECTOR — svg2pdf.js → intermediate jsPDF → embed as PDF page in pdf-lib
    // ===========================================================
    if(vectorSvgIds.size > 0){
      // Self-test svg2pdf with a trivial SVG → temp jsPDF
      let svg2pdfWorks = false;
      try {
        const testJsPdf = new window.jspdf.jsPDF({ unit:'mm', format:[10,10] });
        const testSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        testSvg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        testSvg.setAttribute('viewBox', '0 0 10 10');
        testSvg.setAttribute('width', '10'); testSvg.setAttribute('height', '10');
        const testRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        testRect.setAttribute('width','10'); testRect.setAttribute('height','10'); testRect.setAttribute('fill','red');
        testSvg.appendChild(testRect);
        testSvg.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none';
        document.body.appendChild(testSvg);
        await callSvg2pdf(testSvg, testJsPdf, { x:0, y:0, width:10, height:10 });
        document.body.removeChild(testSvg);
        svg2pdfWorks = true;
        console.log('%c[GSB] svg2pdf self-test: PASSED', 'color:green;font-weight:bold');
      } catch(e){
        console.error('[GSB] svg2pdf self-test FAILED:', e);
        try { document.body.querySelector('svg[style*="-9999"]')?.remove(); } catch(_){}
      }

      if(!svg2pdfWorks){
        console.error('[GSB] svg2pdf broken — moving all SVG logos to raster track');
        for(const oid of vectorSvgIds) rasterIds.add(oid);
        vectorSvgIds.clear();
      }
    }

    if(vectorSvgIds.size > 0){
      // Container must NOT constrain SVG size (no width/height limits).
      // svg2pdf.js calls getComputedStyle — if the SVG is inside a 1px box,
      // computed dimensions collapse and the render breaks.
      const svgContainer = document.createElement('div');
      svgContainer.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none;overflow:visible';
      document.body.appendChild(svgContainer);
      const parser = new DOMParser();

      // Cache: oid → embeddedPage (so we embed once, stamp many times)
      const svgEmbedCache = new Map();

      for(const oid of vectorSvgIds){
        const grp = uniqueLogos.get(oid);
        let svgText = getSvgSource(grp.sample);
        if(!svgText){ rasterIds.add(oid); continue; }
        // Bestaande projecten kunnen nog een ongenormaliseerde bron bevatten
        // (opgeslagen vóór v2.57.0), dus hier nog een keer (v2.57.0).
        svgText = _normalizeSvgColors(svgText);
        // Wat svg2pdf stilzwijgend laat vallen gaat naar raster in plaats van
        // als gat in de export te belanden.
        const risk = _svgExportRisk(svgText);
        if(risk){
          console.warn(`[GSB Export] ${grp.sample._name || oid}: ${risk} → rasterroute`);
          rasterIds.add(oid);
          continue;
        }
        // Kleurwijzigingen op een gebakken stencil-mask staan tot hier alleen
        // in het fill-attribuut; nu de pixels bijkleuren (v2.56.9).
        svgText = await _applyBakedImageColors(svgText);

        let embeddedPage = null;
        try {
          // 1. Determine the logo's physical mm dimensions (un-rotated).
          //    These are the GROUND TRUTH for how big this logo should be.
          const refTile = grp.tiles.find(t => Math.abs(t.angle % 360) <= 0.1) || grp.tiles[0];
          const refSwapped = isDimSwapped(refTile.angle);
          const srcMmW = refSwapped ? refTile.mmH : refTile.mmW;
          const srcMmH = refSwapped ? refTile.mmW : refTile.mmH;

          // 2. Parse SVG into DOM element
          const svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
          const parseErr = svgDoc.querySelector('parsererror');
          if(parseErr) throw new Error('SVG parse error: ' + parseErr.textContent.substring(0, 200));
          let svgEl = svgDoc.documentElement;

          if(!svgEl.getAttribute('xmlns'))
            svgEl.setAttribute('xmlns', 'http://www.w3.org/2000/svg');

          // Ensure viewBox exists
          if(!svgEl.getAttribute('viewBox')){
            const aw = parseFloat(svgEl.getAttribute('width')) || 100;
            const ah = parseFloat(svgEl.getAttribute('height')) || 100;
            svgEl.setAttribute('viewBox', `0 0 ${aw} ${ah}`);
          }

          // Gestapelde clips (clipPath met eigen clip-path) kan svg2pdf niet
          // aan; hier omzetten naar geneste groepen (v2.66.7). Bewust bij de
          // export, zodat ook al opgeslagen projecten goed uitkomen.
          const unchained = _svgUnchainClipPaths(svgEl);
          if(unchained) console.log(`[GSB SVG] ${grp.sample._name || oid}: ${unchained} gestapelde clip(s) omgezet naar geneste groepen`);

          // 3. Read viewBox — this is the SVG's native coordinate system.
          const vbParts = svgEl.getAttribute('viewBox').split(/[\s,]+/).map(Number);
          const vbW = vbParts[2];
          const vbH = vbParts[3];

          // ============================================================
          // IDENTITY-TRANSFORM APPROACH (definitive fix for stretching)
          // ============================================================
          // Previous attempts tried to let svg2pdf.js scale SVG→mm.
          // svg2pdf consistently distorted the content regardless of how
          // we configured width/height/units.
          //
          // New strategy: svg2pdf does ZERO scaling.
          //   - SVG width/height = viewBox dimensions (unitless)
          //   - jsPDF page = viewBox dimensions in POINTS
          //   - svg2pdf target = viewBox dimensions in POINTS
          //   → viewBox ≡ viewport ≡ page ≡ target = identity transform
          //   → svg2pdf just writes SVG paths at native coordinates
          //
          // All physical scaling (to mm) happens AFTER, in pdf-lib's
          // drawPage({width, height}) which is a simple affine transform.
          // ============================================================
          svgEl.setAttribute('width', String(vbW));
          svgEl.setAttribute('height', String(vbH));
          // Strip any preserveAspectRatio that could cause svg2pdf to
          // add offsets or non-uniform scaling within the identity page
          svgEl.setAttribute('preserveAspectRatio', 'none');
          // Remove inline styles that could override dimensions
          svgEl.style.cssText = '';

          console.log(`[GSB SVG] ${grp.sample._name || oid}: ` +
            `viewBox=${vbParts.join(' ')}, target=${srcMmW.toFixed(1)}×${srcMmH.toFixed(1)}mm`);

          // 4. Import into DOM (required for getComputedStyle by svg2pdf)
          const imported = document.importNode(svgEl, true);
          svgContainer.appendChild(imported);

          // 5. Create intermediate jsPDF at VIEWBOX dimensions in POINTS.
          //    1 SVG user unit = 1 point. No mm, no scaling.
          //    CRITICAL: jsPDF silently swaps format[0]/format[1] when the
          //    first dimension > second AND no orientation is specified
          //    (defaults to portrait). This caused ALL previous stretching
          //    bugs — the page became portrait while svg2pdf rendered
          //    landscape content, producing a clipped/stretched result.
          const tmpPdf = new window.jspdf.jsPDF({
            unit: 'pt',
            format: [vbW, vbH],
            orientation: vbW > vbH ? 'landscape' : 'portrait',
            compress: false,
          });

          // 6. svg2pdf renders at viewBox scale — identity, no distortion.
          await callSvg2pdf(imported, tmpPdf, {
            x: 0, y: 0,
            width: vbW, height: vbH,
          });

          // 7. Embed the identity-scale page in pdf-lib.
          //    drawAtTile will scale it to physical mm via drawPage({width,height}).
          const tmpBytes = tmpPdf.output('arraybuffer');
          // Verify jsPDF didn't swap our dimensions
          const jsPdfW = tmpPdf.internal.pageSize.getWidth();
          const jsPdfH = tmpPdf.internal.pageSize.getHeight();
          console.log(`[GSB SVG] Intermediate: ${tmpBytes.byteLength} bytes, ` +
            `requested=${vbW}×${vbH}pt, jsPDF actual=${jsPdfW}×${jsPdfH}pt, ` +
            `match=${Math.abs(jsPdfW-vbW)<0.1 && Math.abs(jsPdfH-vbH)<0.1 ? '✓' : '✗ SWAPPED!'}`);

          const tmpDoc = await PDFDocument.load(tmpBytes);
          const [ep] = await finalDoc.embedPdf(tmpDoc, [0]);
          embeddedPage = ep;
          svgEmbedCache.set(oid, embeddedPage);

          // Clean up DOM
          svgContainer.removeChild(imported);

          console.log(`[GSB] SVG vector embed OK: ${grp.sample._name || oid} (${srcMmW.toFixed(1)}×${srcMmH.toFixed(1)}mm)`);
        } catch(e){
          console.error('[GSB] SVG vector embed FAILED for', oid, ':', e);
          embeddedPage = null;
        }

        if(embeddedPage){
          // Draw at each tile position
          for(const tile of grp.tiles){
            try {
              drawAtTile(embeddedPage, tile, true);
              vectorOk++;
            } catch(e){
              console.error('[GSB] drawPage failed for SVG tile:', e);
              vectorFail++;
            }
          }
        } else {
          // Fallback to raster for this logo
          console.warn('[GSB] SVG logo', oid, 'falling back to raster');
          rasterIds.add(oid);
          vectorFail += grp.tiles.length;
        }
        await yieldFrame();
      }
      document.body.removeChild(svgContainer);
    }

    // ===========================================================
    // TRACK 2: PDF EMBED — original AI/PDF via pdf-lib embedPdf
    // ===========================================================
    // Embeds the ORIGINAL PDF binary — preserves 100% of vector content
    // including gradients, patterns, shadings, text, and complex artwork.
    // NOTE: Only files whose content matches the full artboard reach this track.
    // Auto-cropped files (artboard >> content) are redirected to Track 1/3
    // during classification above, because embedPdf always embeds the full page.
    if(pdfEmbedIds.size > 0){
      const pdfEmbedCache = new Map(); // oid → embeddedPage
      for(const oid of pdfEmbedIds){
        const grp = uniqueLogos.get(oid);
        if(!grp) continue;

        let embeddedPage = pdfEmbedCache.get(oid);
        if(!embeddedPage){
          try {
            const srcBuffer = pdfSourceBuffers.get(oid);
            if(!srcBuffer) throw new Error('No source buffer for ' + oid);
            const srcDoc = await PDFDocument.load(srcBuffer);

            // ALTIJD de volledige pagina embedden — embedPage met een kader
            // bleek content (o.a. tekstpaden) te kunnen verliezen. Het
            // bijsnijden gebeurt nu bij het plaatsen, met een clip-kader.
            const [e0] = await finalDoc.embedPdf(srcDoc, [0]);
            embeddedPage = e0;
            pdfEmbedCache.set(oid, embeddedPage);
            console.log(`[GSB] PDF embed OK: ${grp.sample._name || oid} (${srcBuffer.byteLength} bytes)`);
          } catch(e){
            console.error('[GSB] PDF embed FAILED for', oid, ':', e);
            // Fallback to raster
            rasterIds.add(oid);
            continue;
          }
        }

        const cb = grp.sample._pdfCropBox || null;
        for(const tile of grp.tiles){
          try {
            const ang = (((tile.angle || 0) % 360) + 360) % 360;
            if(cb){
              // Content-gebied van de volledige pagina exact op de tegel schalen,
              // met een clip-kader zodat de rest van het artboard wegvalt.
              // Ook bij gedraaide tegels (v2.66.6): tot dan ging een gedraaide
              // tegel naar drawAtTile, die het HELE artboard (met wit) in de
              // tegel perste. Gevolg: vervormde logo's zodra de opvul-functie
              // ze kantelde, wat op A3/A4/A5 veel vaker gebeurt dan op DTF.
              const visT = _visMm(tile.mmW, tile.mmH, ang);   // v2.66.8: klopt bij elke hoek
              const bW = visT.w * MM_TO_PT;
              const bH = visT.h * MM_TO_PT;
              const cx = tile.mmLeft * MM_TO_PT + bW / 2 + offsetXPt;
              const cy = pageHPt - (tile.mmTop * MM_TO_PT + bH / 2) - offsetYPt;
              // Ongedraaide (logische) tegel, gecentreerd op het midden van de bbox
              const tW = tile.mmW * MM_TO_PT, tH = tile.mmH * MM_TO_PT;
              const tX = cx - tW / 2, tY = cy - tH / 2;
              const sx = tW / Math.max(cb.right - cb.left, 0.01);
              const sy = tH / Math.max(cb.top - cb.bottom, 0.01);
              const P = window.PDFLib;
              page.pushOperators(P.pushGraphicsState());
              if(ang > 0.1 && ang < 359.9){
                // Zelfde rotatie als drawAtTile: rond het bbox-midden
                const rad = -(ang * Math.PI / 180);
                const cos = Math.cos(rad), sin = Math.sin(rad);
                page.pushOperators(P.concatTransformationMatrix(
                  cos, sin, -sin, cos,
                  cx - cos*cx + sin*cy,
                  cy - sin*cx - cos*cy
                ));
              }
              page.pushOperators(
                P.moveTo(tX, tY), P.lineTo(tX + tW, tY), P.lineTo(tX + tW, tY + tH), P.lineTo(tX, tY + tH),
                P.closePath(), P.clip(), P.endPath(),
              );
              page.drawPage(embeddedPage, {
                x: tX - cb.left * sx,
                y: tY - cb.bottom * sy,
                width: embeddedPage.width * sx,
                height: embeddedPage.height * sy,
              });
              page.pushOperators(P.popGraphicsState());
            } else {
              drawAtTile(embeddedPage, tile, true);
            }
            vectorOk++;
          } catch(e){
            console.error('[GSB] drawPage failed for PDF tile:', e);
            vectorFail++;
          }
        }
        await yieldFrame();
      }
    }

    // ===========================================================
    // TRACK 3: RASTER — 300 DPI PNG embedded as image in pdf-lib
    // ===========================================================
    // Cache: oid → embedded PDFImage
    const rasterEmbedCache = new Map();

    for(const oid of rasterIds){
      const grp = uniqueLogos.get(oid);
      if(!grp) continue;
      const sample = grp.sample;

      let embeddedImg = rasterEmbedCache.get(oid);
      if(!embeddedImg){
        try {
          // Find a non-rotated tile's dimensions, or un-swap from a rotated tile
          const refTile = grp.tiles.find(t => Math.abs(t.angle % 360) <= 0.1) || grp.tiles[0];
          const refSwapped = isDimSwapped(refTile.angle);
          const srcMmW = refSwapped ? refTile.mmH : refTile.mmW;
          const srcMmH = refSwapped ? refTile.mmW : refTile.mmH;
          const pngBytes = await rasterizeLogo(sample, srcMmW, srcMmH);
          embeddedImg = await finalDoc.embedPng(pngBytes);
          rasterEmbedCache.set(oid, embeddedImg);
        } catch(e){
          console.error('[GSB] Rasterize failed for', oid, ':', e);
          continue;
        }
      }

      for(const tile of grp.tiles){
        try {
          drawAtTile(embeddedImg, tile, false);
        } catch(e){
          console.error('[GSB] drawImage failed for raster tile:', e);
        }
      }
      await yieldFrame();
    }

    // --- Dimension labels under every logo (proof only) ---
    if(withBackground){
      try {
        const dimFont = await finalDoc.embedFont(window.PDFLib.StandardFonts.Helvetica);
        const dimSize = 7;
        const dimColor = rgb(0.35, 0.35, 0.35);
        const dimBgColor = rgb(1, 1, 1);
        let dimCount = 0;

        for(const [oid, grp] of uniqueLogos){
          for(const tile of grp.tiles){
            // Visual (post-rotation) dimensions in cm
            const swapped = isDimSwapped(tile.angle);
            const wCm = ((swapped ? tile.mmH : tile.mmW) / 10).toFixed(1);
            const hCm = ((swapped ? tile.mmW : tile.mmH) / 10).toFixed(1);
            const dimText = wCm + ' × ' + hCm + ' cm';

            // Position: centered below this tile
            const bboxWPt = (swapped ? tile.mmH : tile.mmW) * MM_TO_PT;
            const tileXPt = tile.mmLeft * MM_TO_PT + offsetXPt;
            const tileYPt = pageHPt - (tile.mmTop + (swapped ? tile.mmW : tile.mmH)) * MM_TO_PT - offsetYPt;

            const textW = dimFont.widthOfTextAtSize(dimText, dimSize);
            const textX = tileXPt + (bboxWPt - textW) / 2;
            const textY = tileYPt - 10; // 10pt below the tile

            // Small white background behind text for readability
            const pad = 2;
            page.drawRectangle({
              x: textX - pad, y: textY - 2,
              width: textW + pad * 2, height: dimSize + 4,
              color: dimBgColor, opacity: 0.85,
            });

            page.drawText(dimText, {
              x: textX, y: textY,
              size: dimSize,
              font: dimFont,
              color: dimColor,
            });
            dimCount++;
          }
        }
        console.log('[GSB Export] Dimension labels drawn for', dimCount, 'logos');
      } catch(dimErr){
        console.warn('[GSB Export] Could not draw dimension labels:', dimErr);
      }
    }

    // --- Save and download ---
    const projectTitle = (document.getElementById('projectTitleInput').value || '').trim();
    const today = new Date();
    const dateStr = String(today.getDate()).padStart(2,'0') + '-' + String(today.getMonth()+1).padStart(2,'0') + '-' + today.getFullYear();
    const safeTitle = projectTitle ? projectTitle.replace(/[^a-zA-Z0-9\-_ ]/g, '').replace(/\s+/g, '-').substring(0, 40) : '';
    const proofTag = withBackground ? '-drukproef' : '';
    const formatTag = SHEET_FORMATS[state.sheetFormat]?.isDTF ? '-dtf' : `-${state.sheetFormat}`;
    const filename = safeTitle
      ? `${safeTitle}${formatTag}${proofTag}-${dateStr}.pdf`
      : `gangsheet${formatTag}${proofTag}-${dateStr}.pdf`;

    const finalBytes = await finalDoc.save();
    const blob = new Blob([finalBytes], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    setTimeout(()=> URL.revokeObjectURL(url), 5000);

    // --- Report results ---
    const totalTiles = [...uniqueLogos.values()].reduce((s, g) => s + g.tiles.length, 0);
    const rasterTiles = totalTiles - vectorOk;
    console.log(`[GSB Export] Done: ${vectorOk} vector, ${rasterTiles} raster, ${vectorFail} fallbacks`);

    if(vectorOk > 0){
      toast(`PDF opgeslagen: ${vectorOk} vector, ${rasterTiles} raster (300 DPI)`, 'success', 5000);
    } else if(vectorFail > 0){
      toast(t('toastPdfRasterFallback'), 'warn', 5000);
    } else {
      toast(t('toastPdfRaster'), 'success', 3000);
    }
    try{ if(window.gsAuth && gsAuth.logUsage) gsAuth.logUsage('export_pdf', { format: state.sheetFormat, proof: !!withBackground }); }catch(_){}
    showPdfProgress(false, `${filename} ${t('pdfSaved')}`);
  } catch(err){
    console.error('PDF export error:', err);
    showPdfProgress(false, 'Export mislukt');
    toast(t('toastPdfExportFailed', err.message || err), 'warn');
  }
}

// Wire up export buttons
exportBtn.onclick = () => runPdfExport(false);
const exportBgBtn = document.getElementById('exportBgBtn');
if(exportBgBtn) exportBgBtn.onclick = () => runPdfExport(true);

/* =========================================================
   PDF PROGRESS INDICATOR (above export button)
   ========================================================= */
function showPdfProgress(show, doneMsg){
  const wrap = document.getElementById('pdfProgressWrap');
  if(show){
    wrap.innerHTML = `<div class="pdf-progress-inner">
      <div class="pdf-spinner"></div>
      <span id="pdfProgressLabel">${t('pdfGenerating')}</span>
    </div>`;
    wrap.classList.add('visible');
    document.getElementById('exportBtn').disabled = true;
    const _bgBtn = document.getElementById('exportBgBtn');
    if(_bgBtn) _bgBtn.disabled = true;
  } else {
    wrap.innerHTML = `<div class="pdf-progress-inner pdf-done">
      <span class="pdf-check">✓</span>
      <span>${doneMsg || ''}</span>
    </div>`;
    document.getElementById('exportBtn').disabled = false;
    const _bgBtn2 = document.getElementById('exportBgBtn');
    if(_bgBtn2) _bgBtn2.disabled = false;
    setTimeout(()=>{ wrap.classList.remove('visible'); wrap.innerHTML = ''; }, 3500);
  }
}
function updatePdfProgress(current, total){
  const label = document.getElementById('pdfProgressLabel');
  if(label){
    if(total > 1) label.textContent = `${t('pdfGenerating')} (${current}/${total})…`;
    else label.textContent = t('pdfGenerating');
  }
}

/* =========================================================
   TOAST + MODAL
   ========================================================= */
const toastWrap = document.getElementById('toastWrap');
/* =========================================================
   CANVAS LOADING OVERLAY
   ========================================================= */
function showCanvasLoader(pct, label){
  const el = document.getElementById('canvasPct');
  if(!el) return;
  const numEl = document.getElementById('canvasPctNum');
  const lblEl = document.getElementById('canvasPctLabel');
  if(numEl) numEl.textContent = (typeof pct === 'number' ? Math.round(pct) : 0) + '%';
  if(lblEl && label) lblEl.textContent = label;
  el.classList.add('active');
}
function hideCanvasLoader(){
  const el = document.getElementById('canvasPct');
  if(el) el.classList.remove('active');
}

/* ── Logo loading overlay (centered on canvas) ── */
let _logoLoadTimer = null;
function showLogoLoading(text){
  const ov = document.getElementById('logoLoadOverlay');
  const tx = document.getElementById('logoLoadText');
  const bar = document.getElementById('logoLoadBarFill');
  if(!ov) return;
  if(tx) tx.textContent = text || 'Logo laden…';
  if(bar) bar.style.width = '0%';
  ov.classList.add('active');
  // Animate the bar in steps to give visual feedback
  clearInterval(_logoLoadTimer);
  let pct = 0;
  _logoLoadTimer = setInterval(()=>{
    pct += Math.random() * 12 + 3;
    if(pct > 90) pct = 90; // Never reach 100 until hideLogoLoading
    if(bar) bar.style.width = pct + '%';
  }, 300);
}
function hideLogoLoading(){
  clearInterval(_logoLoadTimer);
  const ov = document.getElementById('logoLoadOverlay');
  const bar = document.getElementById('logoLoadBarFill');
  if(bar) bar.style.width = '100%';
  setTimeout(()=>{
    if(ov) ov.classList.remove('active');
    if(bar) bar.style.width = '0%';
  }, 350);
}

function toast(msg, type='info', ms=3000, toastId, dismissLabel){
  const el = document.createElement('div');
  el.className = 'toast ' + type + (ms === 0 ? ' sticky' : '');
  if(toastId) el.dataset.toastId = toastId;
  const text = document.createElement('span');
  text.className = 'toast-text';
  text.textContent = msg;
  el.appendChild(text);
  if(ms === 0){
    const close = document.createElement('button');
    close.type = 'button';
    if(dismissLabel){
      // Text button instead of × icon
      close.className = 'toast-dismiss-btn';
      close.textContent = dismissLabel;
    } else {
      close.className = 'toast-close';
      close.setAttribute('aria-label', 'Sluiten');
      close.innerHTML = '&times;';
    }
    close.onclick = ()=>{
      el.style.opacity = '0';
      el.style.transform = 'translateY(-6px)';
      setTimeout(()=>el.remove(), 300);
    };
    el.appendChild(close);
  } else {
    setTimeout(()=>{ el.style.opacity='0'; el.style.transform='translateY(-6px)'; }, ms);
    setTimeout(()=>el.remove(), ms+400);
  }
  toastWrap.appendChild(el);
}

function dismissToast(id){
  const el = toastWrap.querySelector(`[data-toast-id="${id}"]`);
  if(el){
    el.style.opacity = '0';
    el.style.transform = 'translateY(-6px)';
    setTimeout(()=>el.remove(), 300);
  }
}

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalActions = document.getElementById('modalActions');

function openModal(title, body, buttons){
  return new Promise(resolve=>{
    modalTitle.textContent = title;
    modalBody.textContent = body;
    modalActions.innerHTML = '';
    buttons.forEach(b=>{
      const btn = document.createElement('button');
      btn.className = 'btn ' + (b.primary ? 'btn-primary' : 'btn-ghost');
      btn.textContent = b.label;
      btn.onclick = ()=>{ modal.classList.remove('open'); resolve(b.val); };
      modalActions.appendChild(btn);
    });
    modal.classList.add('open');
  });
}

function confirmModal(title, body, opts={}){
  return openModal(title, body, [
    { label: opts.cancelLabel || t('cancel'), val:false },
    { label: opts.okLabel     || t('ok'),     val:true, primary:true },
  ]);
}

/* =========================================================
   REPACK — shelf-packs every logo on the current canvas using the new gap.
   Single canvas mode: overflow items trigger a warning (no tab spilling).
   ========================================================= */
function repackAll(opts){
  opts = opts || {};   // { silent, noUndo, dry } — voor automatisch indelen bij kopiëren
  if(state.fillTemplate){ tileSheet(); return null; }
  const objs = canvas.getObjects().filter(o=>o._mmW && o._mmH && !o._isFillTile);
  if(objs.length === 0) return null;

  canvas.discardActiveObject();

  const gap = state.gapMm || 0;
  const sheetW = state.sheet.w;
  let sheetH = state.sheet.h;
  const isDTF = !!SHEET_FORMATS[state.sheetFormat]?.isDTF;

  /* ── Skyline bottom-left packer ──
     Tracks the "skyline" — the top edge of occupied space at each x position.
     For every item we try both orientations (normal + rotated 90°) and pick
     the placement that adds the least height. This fills side-gaps naturally
     because smaller items slide into lower parts of the skyline. */

  // v2.64.0: gegroepeerde logo's (≥2 leden op het vel) gaan als één blok mee;
  // binnen het blok blijven positie, draaiing en spiegeling ongemoeid.
  const _blockMap = new Map();
  objs.forEach(o => {
    if(!o._userGroup) return;
    if(!_blockMap.has(o._userGroup)) _blockMap.set(o._userGroup, []);
    _blockMap.get(o._userGroup).push(o);
  });
  for(const [k, arr] of _blockMap) if(arr.length < 2) _blockMap.delete(k);
  const _inBlock = new Set();
  _blockMap.forEach(arr => arr.forEach(o => _inBlock.add(o)));
  const singles = objs.filter(o => !_inBlock.has(o));

  // Reset all rotations/flips to 0° before repacking — prevents accumulation
  // (e.g. 90°+90°=180° upside down) and ensures the packer only applies 0° or 90°.
  singles.forEach(o => {
    o.rotate(0);
    o.flipX = false;
    o.flipY = false;
    // Recalculate scales so visual size matches _mmW × _mmH at angle=0
    o.scaleX = (o._mmW * displayPxPerMm) / o.width;
    o.scaleY = (o._mmH * displayPxPerMm) / o.height;
    o.setCoords();
  });

  // Gather items with their ORIGINAL (un-rotated) mm dimensions
  const items = singles.map(o => {
    // Use _mmW/_mmH which are the logical dimensions
    return { obj: o, origW: o._mmW, origH: o._mmH, area: o._mmW * o._mmH };
  });
  _blockMap.forEach((arr, gid) => {
    const rs = arr.map(o => { o.setCoords(); return o.getBoundingRect(true, true); });
    const l = Math.min(...rs.map(r => r.left)), tp = Math.min(...rs.map(r => r.top));
    const rr = Math.max(...rs.map(r => r.left + r.width)), bb = Math.max(...rs.map(r => r.top + r.height));
    const w = (rr - l) / displayPxPerMm, h = (bb - tp) / displayPxPerMm;
    items.push({
      obj: null, isBlock: true, blockGid: 'ug:' + gid, origW: w, origH: h, area: w * h,
      members: arr.map((o, i) => ({ o, dx: (rs[i].left - l) / displayPxPerMm, dy: (rs[i].top - tp) / displayPxPerMm })),
    });
  });

  // Sort for skyline packing, maar houd kopieën van hetzelfde logo ALTIJD bij elkaar:
  //  1. per logo-groep (_originalId) — groepen met (vrijwel) dezelfde hoogte blijven in
  //     volgorde van verschijnen, zodat wit/groen niet door elkaar raken bij gelijke maat
  //  2. groepen met duidelijk andere hoogte: hoogste eerst (beter voor skyline-packing)
  //  3. binnen een groep: hoogste/grootste eerst
  const _gidOf = o => (o._originalId != null ? o._originalId : ('s' + o._id));
  const _groups = new Map();
  items.forEach(it => {
    const gid = it.isBlock ? it.blockGid : _gidOf(it.obj);
    let g = _groups.get(gid);
    if(!g){ g = { order: _groups.size, maxH: 0 }; _groups.set(gid, g); }
    if(it.origH > g.maxH) g.maxH = it.origH;
    it.gid = gid;
  });
  _groups.forEach(g => { g.hKey = Math.round(g.maxH * 2); }); // 0,5 mm-emmers: tegen float-ruis
  items.sort((a,b) => {
    if(a.gid !== b.gid){
      const ga = _groups.get(a.gid), gb = _groups.get(b.gid);
      return (gb.hKey - ga.hKey) || (ga.order - gb.order);
    }
    return b.origH - a.origH || b.area - a.area;
  });

  // Indelen in een functie: we proberen met én zonder draaien en kiezen alleen
  // voor draaien als het echt winst oplevert (v2.62.2).
  const pack = (allowRot) => {
  let sheetH = state.sheet.h;
  // Skyline: array of {x, y, width} segments, initially one segment spanning full width at y=0
  let skyline = [{ x: 0, y: 0, width: sheetW }];
  const overflow = [];
  const placements = []; // {item, x, y, w, h, rotated}

  // Find the skyline segment index that covers position x
  const segAt = (sx) => {
    for(let i = 0; i < skyline.length; i++){
      if(sx >= skyline[i].x && sx < skyline[i].x + skyline[i].width) return i;
    }
    return -1;
  };

  // Get the max skyline height under a rectangle [rx, rx+rw]
  const maxSkylineUnder = (rx, rw) => {
    let maxY = 0;
    for(let i = 0; i < skyline.length; i++){
      const s = skyline[i];
      const sx1 = s.x, sx2 = s.x + s.width;
      // Check overlap
      if(sx2 > rx + 0.01 && sx1 < rx + rw - 0.01){
        if(s.y > maxY) maxY = s.y;
      }
    }
    return maxY;
  };

  // Place a rectangle: update skyline by raising segments under [rx, rx+rw] to newTop
  const placeSkyline = (rx, rw, newTop) => {
    const newSkyline = [];
    for(let i = 0; i < skyline.length; i++){
      const s = skyline[i];
      const sx1 = s.x, sx2 = s.x + s.width;
      // Fully outside the placed rect — keep as-is
      if(sx2 <= rx + 0.01 || sx1 >= rx + rw - 0.01){
        newSkyline.push(s);
        continue;
      }
      // Partially or fully covered
      // Left portion outside rect
      if(sx1 < rx - 0.01){
        newSkyline.push({ x: sx1, y: s.y, width: rx - sx1 });
      }
      // Right portion outside rect
      if(sx2 > rx + rw + 0.01){
        newSkyline.push({ x: rx + rw, y: s.y, width: sx2 - (rx + rw) });
      }
    }
    // Add the placed segment
    newSkyline.push({ x: rx, y: newTop, width: rw });
    // Sort by x
    newSkyline.sort((a,b) => a.x - b.x);
    // Merge adjacent segments with same y
    const merged = [newSkyline[0]];
    for(let i = 1; i < newSkyline.length; i++){
      const prev = merged[merged.length - 1];
      const cur = newSkyline[i];
      if(Math.abs(prev.x + prev.width - cur.x) < 0.01 && Math.abs(prev.y - cur.y) < 0.01){
        prev.width += cur.width;
      } else {
        merged.push(cur);
      }
    }
    skyline = merged;
  };

  // Try to place a block of dimensions bw×bh on the skyline.
  // Returns {x, y, waste} of best position, or null if doesn't fit.
  const findBestPos = (bw, bh, maxH) => {
    let bestX = -1, bestY = Infinity, bestWaste = Infinity;
    // Try every skyline segment as a left edge
    for(let i = 0; i < skyline.length; i++){
      const sx = skyline[i].x;
      if(sx + bw > sheetW + 0.01) continue;
      const baseY = maxSkylineUnder(sx, bw);
      if(baseY + bh > maxH + 0.01) continue;
      // "waste" = how high this placement sits. Lower is better.
      // Tiebreak: prefer leftmost position.
      if(baseY < bestY || (baseY === bestY && sx < bestX)){
        bestY = baseY;
        bestX = sx;
        bestWaste = baseY + bh;
      }
    }
    // Also try aligned to right edges of skyline segments
    for(let i = 0; i < skyline.length; i++){
      const sx = skyline[i].x + skyline[i].width - bw;
      if(sx < -0.01 || sx + bw > sheetW + 0.01) continue;
      const baseY = maxSkylineUnder(sx, bw);
      if(baseY + bh > maxH + 0.01) continue;
      if(baseY < bestY || (baseY === bestY && sx < bestX)){
        bestY = baseY;
        bestX = sx;
        bestWaste = baseY + bh;
      }
    }
    if(bestX < 0) return null;
    return { x: bestX, y: bestY, waste: bestWaste };
  };

  items.forEach(item => {
    const w = item.origW, h = item.origH;
    const fitsNormal  = w <= sheetW + 0.01;
    const fitsRotated = !item.isBlock && (allowRot || !fitsNormal) && h <= sheetW + 0.01;
    if(!fitsNormal && !fitsRotated){ overflow.push(item); return; }

    // Add gap to dimensions for packing, but place at position without gap
    const gw = w + gap, gh = h + gap;
    const grw = h + gap, grh = w + gap;

    let bestPlacement = null;

    // Try normal orientation
    if(fitsNormal){
      const pos = findBestPos(gw, gh, sheetH + gap);
      if(pos) bestPlacement = { x: pos.x, y: pos.y, w, h, gw, gh, rotated: false, waste: pos.waste };
    }
    // Try rotated
    if(fitsRotated){
      const pos = findBestPos(grw, grh, sheetH + gap);
      if(pos){
        if(!bestPlacement || pos.waste < bestPlacement.waste){
          bestPlacement = { x: pos.x, y: pos.y, w: h, h: w, gw: grw, gh: grh, rotated: true, waste: pos.waste };
        }
      }
    }

    // Auto-extend DTF roll if neither orientation fits
    if(!bestPlacement && isDTF){
      for(let ext = 0; ext < 20 && !bestPlacement; ext++){
        sheetH = Math.min(MAX_LENGTH_MM, sheetH + 500);
        if(fitsNormal){
          const pos = findBestPos(gw, gh, sheetH + gap);
          if(pos) bestPlacement = { x: pos.x, y: pos.y, w, h, gw, gh, rotated: false, waste: pos.waste };
        }
        if(!bestPlacement && fitsRotated){
          const pos = findBestPos(grw, grh, sheetH + gap);
          if(pos) bestPlacement = { x: pos.x, y: pos.y, w: h, h: w, gw: grw, gh: grh, rotated: true, waste: pos.waste };
        }
      }
    }

    if(!bestPlacement){ overflow.push(item); return; }

    // Update skyline with placed rectangle (including gap)
    placeSkyline(bestPlacement.x, bestPlacement.gw, bestPlacement.y + bestPlacement.gh);
    placements.push(bestPlacement);
    bestPlacement.item = item;
  });
  return { placements, overflow, sheetH };
  }; // end pack

  const _maxBottom = r => r.placements.reduce((m, p) => Math.max(m, p.y + p.h), 0);
  const _noRot = pack(false);
  const _rot = pack(true);
  const _useRot = _rot.overflow.length < _noRot.overflow.length ||
    (_rot.overflow.length === _noRot.overflow.length && _maxBottom(_rot) < _maxBottom(_noRot) - 1);
  const _chosen = _useRot ? _rot : _noRot;
  const overflow = _chosen.overflow;
  const placements = _chosen.placements;

  // DTF-rol langer maken als de indeling dat nodig had
  if(isDTF && _chosen.sheetH > state.sheet.h){
    state.sheet.h = _chosen.sheetH;
    state.rollLengthM = _chosen.sheetH / 1000;
    resizeSheet();
    const inp = document.getElementById('rollLengthInput');
    if(inp) inp.value = state.rollLengthM;
  }

  // Apply placements to canvas objects — preserve exact _mmW/_mmH to prevent drift
  placements.forEach((p, idx) => {
    const item = p.item;
    if(!item) return;
    if(item.isBlock){
      // groep: alle leden met dezelfde onderlinge afstand verschuiven
      item.members.forEach(m => {
        const o = m.o;
        o.setCoords();
        const br = o.getBoundingRect(true, true);
        o.left += ((p.x + m.dx) * displayPxPerMm) - br.left;
        o.top  += ((p.y + m.dy) * displayPxPerMm) - br.top;
        o.setCoords();
        o._mmLeft = p.x + m.dx;
        o._mmTop  = p.y + m.dy;
      });
      return;
    }
    const o = item.obj;

    // Save original logical dimensions before any transforms
    const savedMmW = item.origW;
    const savedMmH = item.origH;

    // Set absolute rotation: 0° (normal) or 90° (rotated).
    o.rotate(p.rotated ? _packRotAngle(o) : 0);
    o.setCoords();

    // Position via bounding-rect offset — works with any rotation/origin
    const br = o.getBoundingRect(true, true);
    o.left += (p.x * displayPxPerMm) - br.left;
    o.top  += (p.y * displayPxPerMm) - br.top;
    o.setCoords();

    // Set mm values directly — don't use syncMmFromPx to avoid bounding-rect drift
    o._mmLeft = p.x;
    o._mmTop  = p.y;
    o._mmW    = savedMmW;
    o._mmH    = savedMmH;
  });

  // Shrink DTF roll to fit content tightly
  if(isDTF){
    const maxBottom = placements.reduce((m, p) => Math.max(m, p.y + p.h), 0);
    const newH = Math.max(1000, Math.ceil((maxBottom + gap) / 100) * 100);
    if(newH < state.sheet.h){
      state.sheet.h = newH;
      state.rollLengthM = newH / 1000;
      resizeSheet();
      const inp = document.getElementById('rollLengthInput');
      if(inp) inp.value = state.rollLengthM;
    }
  }

  canvas.requestRenderAll();
  if(!opts.dry){
    renderItemList();
    updateInfoBar();
    updateSummary();
    if(!opts.noUndo) pushUndo();
  }

  if(overflow.length > 0 && !opts.silent){
    toast(`${overflow.length} × ${t('sheetFullNoSpill')}`, 'warn');
  }
  return { overflow: overflow.length };
}

/* ── Past het als alle logo's opnieuw worden ingedeeld? ──
   Proefindeling met n stand-in(s) van mmW×mmH; daarna wordt alles teruggezet.
   Alleen voor vaste formaten — een DTF-rol groeit gewoon mee. */
function _snapshotLayout(){
  return canvas.getObjects().filter(o => o._mmW).map(o => ({
    o, left:o.left, top:o.top, angle:o.angle, flipX:o.flipX, flipY:o.flipY,
    scaleX:o.scaleX, scaleY:o.scaleY, mmL:o._mmLeft, mmT:o._mmTop, mmW:o._mmW, mmH:o._mmH
  }));
}
function _restoreLayout(snap){
  snap.forEach(s => {
    s.o.set({ left:s.left, top:s.top, angle:s.angle, flipX:s.flipX, flipY:s.flipY, scaleX:s.scaleX, scaleY:s.scaleY });
    s.o._mmLeft = s.mmL; s.o._mmTop = s.mmT; s.o._mmW = s.mmW; s.o._mmH = s.mmH;
    s.o.setCoords();
  });
}
function _canFitByRepack(mmW, mmH, oid, n){
  if(state.manualMode || state.fillTemplate) return false;
  if(SHEET_FORMATS[state.sheetFormat]?.isDTF) return false;
  const snap = _snapshotLayout();
  const active = canvas.getActiveObject();
  const stands = [];
  for(let k = 0; k < (n || 1); k++){
    const st = new fabric.Rect({ originX:'left', originY:'top', width:10, height:10, left:0, top:0 });
    st._mmW = mmW; st._mmH = mmH; st._mmLeft = 0; st._mmTop = 0; st._originalId = oid; st._id = 'dry' + k;
    canvas.add(st); stands.push(st);
  }
  let ok = false;
  try {
    const res = repackAll({ silent:true, noUndo:true, dry:true });
    ok = !!res && res.overflow === 0;
  } finally {
    stands.forEach(st => canvas.remove(st));
    _restoreLayout(snap);
    if(active && canvas.getObjects().includes(active)) canvas.setActiveObject(active);
    canvas.requestRenderAll();
  }
  return ok;
}

/* =========================================================
   GAP STEPPER (left sidebar section 3)
   ========================================================= */
let gapTimer = null;

function syncGapUI(){
  const inp = document.getElementById('gapInput');
  const unitLbl = document.getElementById('gapUnitLabel');
  if(!inp) return;
  const isCm = state.unit === 'cm';
  inp.step = isCm ? '0.1' : '0.5';
  inp.value = isCm ? (state.gapMm / 10).toFixed(1) : state.gapMm;
  if(unitLbl) unitLbl.textContent = isCm ? 'cm' : 'mm';
}

function applyGapChange(newMm){
  state.gapMm = Math.max(0, Math.min(20, newMm));
  syncGapUI();
  undoRedoStack._statsDirty = true;
  clearTimeout(gapTimer);
  gapTimer = setTimeout(()=>{
    if(state.fillTemplate) tileSheet();
    else repackAll();
  }, 300);
}

document.getElementById('gapDec').onclick = ()=>{
  const step = state.unit === 'cm' ? 1 : 0.5;
  applyGapChange(state.gapMm - step);
};
document.getElementById('gapInc').onclick = ()=>{
  const step = state.unit === 'cm' ? 1 : 0.5;
  applyGapChange(state.gapMm + step);
};
document.getElementById('gapInput').onchange = e=>{
  let v = parseFloat(e.target.value) || 0;
  if(state.unit === 'cm') v *= 10;
  applyGapChange(v);
};

/* =========================================================
   SHEET BACKGROUND PICKER
   ========================================================= */
let _bgManuallyChosen = false;
document.getElementById('bgPicker').addEventListener('click', e=>{
  if(!e.target.dataset.bg) return;
  const bg = e.target.dataset.bg;
  _bgManuallyChosen = true;
  state.sheetBg = bg;
  [...e.currentTarget.children].forEach(el=>el.classList.toggle('active', el.dataset.bg===bg));
  const shadow = document.getElementById('sheetShadow');
  shadow.classList.remove('bg-white','bg-gray','bg-black','bg-checker');
  shadow.classList.add('bg-'+bg);
});

/* Logo's met wit standaard op zwarte achtergrond tonen (alleen preview).
   Detecteert (bijna-)witte pixels in het logo en zet de vel-achtergrond
   op zwart — tenzij de gebruiker zelf al een achtergrond koos. */
function autoDarkBgForWhiteLogo(obj){
  if(_bgManuallyChosen || state.sheetBg === 'black' || !obj) return;
  try{
    const natW = obj.width || 1, natH = obj.height || 1;
    const mult = Math.min(1, 64 / Math.max(natW, natH));
    if(!obj.toCanvasElement) return;
    const el = obj.toCanvasElement(mult);
    const ctx = el.getContext('2d');
    const d = ctx.getImageData(0, 0, el.width, el.height).data;
    let white = 0, opaque = 0;
    for(let i = 0; i < d.length; i += 4){
      if(d[i+3] < 40) continue;
      opaque++;
      if(d[i] >= 245 && d[i+1] >= 245 && d[i+2] >= 245) white++;
    }
    if(opaque > 0 && white / opaque > 0.02){
      state.sheetBg = 'black';
      const picker = document.getElementById('bgPicker');
      if(picker) [...picker.children].forEach(sw => sw.classList.toggle('active', sw.dataset.bg === 'black'));
      const shadow = document.getElementById('sheetShadow');
      if(shadow){
        shadow.classList.remove('bg-white','bg-gray','bg-black','bg-checker');
        shadow.classList.add('bg-black');
      }
      toast('Logo bevat wit — achtergrond op zwart gezet (alleen preview, export blijft transparant)', 'info', 4000);
    }
  }catch(e){ /* detection is best-effort */ }
}
window.autoDarkBgForWhiteLogo = autoDarkBgForWhiteLogo;

/* =========================================================
   ZOOM
   ========================================================= */
function setZoom(z){
  state.zoom = Math.max(0.25, Math.min(4, z));
  resizeSheet();
}
document.getElementById('zoomInBtn').onclick  = ()=>setZoom(state.zoom * 1.25);
document.getElementById('zoomOutBtn').onclick = ()=>setZoom(state.zoom / 1.25);
document.getElementById('zoomFitBtn').onclick = ()=>setZoom(1);
document.getElementById('zoomOneBtn').onclick = ()=>setZoom(2);

/* =========================================================
   UNDO/REDO BUTTONS
   ========================================================= */
document.getElementById('undoBtn').onclick = ()=>undo();
document.getElementById('redoBtn').onclick = ()=>redo();

/* =========================================================
   PROJECT SAVE/LOAD
   ========================================================= */
/* =========================================================
   OPTIMIZE LAYOUT
   ========================================================= */
const _optBtn = document.getElementById('optimizeBtn');
if(_optBtn) _optBtn.onclick = ()=>{
  const objs = canvas.getObjects().filter(o=>o._mmW);
  if(objs.length < 2) return;
  // If manual mode is active, ask before optimizing (switches to auto)
  if(state.manualMode){
    confirmModal(t('manualModeLabel'), t('manualModeOptimizeWarn') + ' ' + t('manualModeConfirm'), {okLabel: t('ok'), cancelLabel: t('cancel')}).then(ok => {
      if(!ok) return;
      state.manualMode = false;
      _updateManualModeUI();
      _doOptimize();
    });
    return;
  }
  _doOptimize();
};
function _doOptimize(){
  const objs = canvas.getObjects().filter(o=>o._mmW);
  if(objs.length < 2) return;
  pushUndo();
  if(objs.length > 20){
    showCanvasLoader(0, 'Indeling optimaliseren');
    setTimeout(() => {
      repackAll();
      hideCanvasLoader();
      toast(t('optimizeDone'), 'success');
    }, 50);
  } else {
    repackAll();
    toast(t('optimizeDone'), 'success');
  }
};

/* =========================================================
   MANUAL MODE TOGGLE
   ========================================================= */
function _updateManualModeUI(){
  const cb = document.getElementById('manualModeToggle');
  const badge = document.getElementById('manualBadge');
  if(cb) cb.checked = state.manualMode;
  if(badge) badge.classList.toggle('active', state.manualMode);
  _styleGroupSelection();   // draaihendel van een selectie volgt de modus (v2.66.8)
}

const _manualToggle = document.getElementById('manualModeToggle');
if(_manualToggle) _manualToggle.addEventListener('change', ()=>{
  if(_manualToggle.checked){
    // Switching TO manual mode
    state.manualMode = true;
    _updateManualModeUI();
    toast(t('manualModeOn'), 'info', 2500);
  } else {
    // Switching BACK to automatic — styled confirm dialog
    _manualToggle.checked = true; // keep checked until user confirms
    confirmModal(t('manualModeLabel'), t('manualModeConfirm'), {okLabel: t('ok'), cancelLabel: t('cancel')}).then(ok => {
      if(!ok){
        return; // user cancelled, checkbox stays checked
      }
      state.manualMode = false;
      _manualToggle.checked = false;
      _updateManualModeUI();
      pushUndo();
      const objs = canvas.getObjects().filter(o=>o._mmW);
      if(objs.length > 1){
        showCanvasLoader(0, 'Indeling optimaliseren');
        setTimeout(() => {
          repackAll();
          hideCanvasLoader();
          toast(t('manualModeOff'), 'success', 2500);
        }, 50);
      } else {
        toast(t('manualModeOff'), 'success', 2500);
      }
    });
  }
});

/* Preview functionality removed */

/* Keyboard shortcuts: now shown in the info panel (ⓘ button) */


/* =========================================================
   GROEPEREN · KOPIËREN/PLAKKEN · RECHTERMUISMENU  (v2.64.0)
   ---------------------------------------------------------
   Een groep is géén fabric.Group: elk logo blijft een los object op het
   vel (export, DPI-check, kleuren en bewerken blijven per logo werken).
   Leden delen alleen een _userGroup-id. Klikken op één lid selecteert de
   hele groep (en slepen verplaatst hem meteen); dubbelklik kiest één logo.
   Bij indelen/optimaliseren wordt een groep als één blok geplaatst.
   ========================================================= */
const _GROUP_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:4px"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><path d="M1 1h22v22H1z" stroke-dasharray="3 3" opacity=".6"/></svg>';
const _UNGROUP_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align:-2px;margin-right:4px"><rect x="2" y="2" width="8" height="8" rx="1.5"/><rect x="14" y="14" width="8" height="8" rx="1.5"/></svg>';

/* Absoluut omhullend kader (canvas-px), ook voor een logo binnen een
   meervoudige selectie: fabric's getBoundingRect geeft daar coördinaten
   relatief aan de selectie. calcTransformMatrix rekent de selectie wél mee. */
function _absRect(o){
  if(!o.group) return o.getBoundingRect(true, true);
  const m = o.calcTransformMatrix();
  const d = o._getNonTransformedDimensions();
  const pts = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([sx, sy]) => fabric.util.transformPoint(new fabric.Point(sx * d.x / 2, sy * d.y / 2), m));
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  const l = Math.min(...xs), tp = Math.min(...ys);
  return { left: l, top: tp, width: Math.max(...xs) - l, height: Math.max(...ys) - tp };
}
/* mm-positie (en bij schalen ook mm-maat) van een logo bijwerken, ook binnen een selectie */
function _syncMemberMm(o){
  const r = _absRect(o);
  const px = displayPxPerMm;
  o._mmLeft = r.left / px;
  o._mmTop  = r.top / px;
  const lm = _logicalMm(o);   // v2.66.8: uit de schaal, klopt bij elke hoek
  o._mmW = lm.w;
  o._mmH = lm.h;
}

function _newGroupId(){ return 'ug' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function _logoObjs(){ return canvas.getObjects().filter(o => o._mmW); }
function _groupMembers(gid){ return gid ? _logoObjs().filter(o => o._userGroup === gid) : []; }
function _gsbModalOpen(){
  return !!document.querySelector('.gsb-modal-backdrop.open, .modal-backdrop.open, .modal-backdrop.show, .info-panel-backdrop.open');
}

/* Is de selectie precies één complete groep? → groeps-id, anders null */
function _selectionGroupId(objs){
  if(!objs || objs.length < 2) return null;
  const gid = objs[0]._userGroup;
  if(!gid || !objs.every(o => o._userGroup === gid)) return null;
  return _groupMembers(gid).length === objs.length ? gid : null;
}

function _selectObjects(objs){
  canvas.discardActiveObject();
  if(objs.length === 1) canvas.setActiveObject(objs[0]);
  else if(objs.length > 1) canvas.setActiveObject(new fabric.ActiveSelection(objs, { canvas }));
  canvas.requestRenderAll();
}

/* Groep herkenbaar maken: gestippeld selectiekader */
function _styleGroupSelection(){
  const a = canvas.getActiveObject();
  if(a && a.type === 'activeSelection'){
    // v2.66.8: zijhendels uit (die schalen niet-proportioneel) en buiten de
    // handmatige modus geen vrije draaihendel; draaien kan met de knop.
    a.setControlsVisibility({ mt:false, mb:false, ml:false, mr:false, mtr: !!state.manualMode });
    a.borderDashArray = _selectionGroupId(a._objects) ? [7, 4] : null;
    canvas.requestRenderAll();
  }
}

/* Selectie aanvullen met de overige leden van aangeklikte groepen */
let _expandingGroup = false;
function _expandToGroups(){
  if(_expandingGroup) return false;
  const act = canvas.getActiveObjects();
  if(!act.length) return false;
  const gids = new Set(act.map(o => o._userGroup).filter(Boolean));
  if(!gids.size) return false;
  const want = _logoObjs().filter(o => act.includes(o) || gids.has(o._userGroup));
  if(want.length === act.length) return false;
  _expandingGroup = true;
  try { _selectObjects(want); } finally { _expandingGroup = false; }
  return true;
}

/* Klik op een groepslid: vóórdat fabric de klik verwerkt de hele groep
   selecteren en die als doel doorgeven, zodat je in één beweging sleept. */
canvas.on('mouse:down:before', opt => {
  const e = opt.e || {}, tgt = opt.target;
  if(!tgt || !tgt._userGroup || e.shiftKey || (e.button != null && e.button !== 0)) return;
  if(canvas.getActiveObject() === tgt) return;          // los gekozen (dubbelklik)
  const members = _groupMembers(tgt._userGroup);
  if(members.length < 2) return;
  _expandingGroup = true;
  try { _selectObjects(members); } finally { _expandingGroup = false; }
  _styleGroupSelection();
  canvas._target = canvas.getActiveObject();
});

/* Dubbelklik binnen een groep: alleen dat logo selecteren */
canvas.on('mouse:dblclick', opt => {
  const a = canvas.getActiveObject();
  if(!a || a.type !== 'activeSelection' || !_selectionGroupId(a._objects)) return;
  const p = canvas.getPointer(opt.e);
  const hit = a._objects.slice().reverse().find(o => {
    const r = _absRect(o);
    return p.x >= r.left && p.x <= r.left + r.width && p.y >= r.top && p.y <= r.top + r.height;
  });
  if(!hit) return;
  canvas.discardActiveObject();
  canvas.setActiveObject(hit);
  canvas.requestRenderAll();
});

/* Meervoudige selectie (groep) verplaatst: binnen het vel houden, niet laten
   overlappen en de mm-posities van alle leden bijwerken (export en vrije-plek
   zoeken rekenen met _mmLeft/_mmTop). */
canvas.on('object:modified', opt => {
  const sel = opt.target;
  if(!sel || sel.type !== 'activeSelection') return;
  if(!state.manualMode){ clampObjToSheet(sel); preventOverlap(sel); }
  (sel._objects || []).forEach(_syncMemberMm);
  autoExtendIfNeeded();
  // Undo-stap: zie canvas.on('object:modified') bij de undo-code
  canvas.requestRenderAll();
  updateInfoBar();
});

function groupSelected(){
  const objs = canvas.getActiveObjects().filter(o => o._mmW);
  if(objs.length < 2){ toast(t('groupNeedTwo'), 'info', 2600); return; }
  if(_selectionGroupId(objs)) return;
  pushUndo();
  const gid = _newGroupId();
  objs.forEach(o => { o._userGroup = gid; });
  _styleGroupSelection();
  renderSelectedPanel();
  toast(t('groupDone', objs.length), 'success', 2200);
}
function ungroupSelected(){
  const objs = canvas.getActiveObjects().filter(o => o._mmW && o._userGroup);
  if(!objs.length) return;
  pushUndo();
  const gids = new Set(objs.map(o => o._userGroup));
  _logoObjs().forEach(o => { if(gids.has(o._userGroup)) delete o._userGroup; });
  _styleGroupSelection();
  renderSelectedPanel();
  toast(t('ungroupDone'), 'info', 2000);
}

function _deleteActive(){
  const objs = canvas.getActiveObjects().filter(o => o._mmW);
  if(!objs.length) return;
  if(objs.length === 1){ removeObj(objs[0]); return; }
  pushUndo();
  canvas.discardActiveObject();
  objs.forEach(o => canvas.remove(o));
  canvas.requestRenderAll();
  renderItemList(); renderSelectedPanel(); updateInfoBar(); updateSummary();
}

/* ── Klembord (binnen de builder) ──
   Bij kopiëren wordt alles vastgelegd wat nodig is om de logo's opnieuw op
   te bouwen; plakken werkt dus ook als het origineel intussen is verwijderd.
   Onderlinge plaatsing (en groepen) blijven behouden. */
let _gsbClip = null;
const _CLIP_SKIP = { _id:1, _mmLeft:1, _mmTop:1, _isFillTile:1, _userGroup:1 };
function copySelection(silent){
  const objs = canvas.getActiveObjects().filter(o => o._mmW);
  if(!objs.length) return false;
  const px = displayPxPerMm;
  const rects = objs.map(_absRect);
  const minL = Math.min(...rects.map(r => r.left)), minT = Math.min(...rects.map(r => r.top));
  const maxR = Math.max(...rects.map(r => r.left + r.width)), maxB = Math.max(...rects.map(r => r.top + r.height));
  const grpCount = {};
  objs.forEach(o => { if(o._userGroup) grpCount[o._userGroup] = (grpCount[o._userGroup] || 0) + 1; });
  _gsbClip = {
    bw: (maxR - minL) / px, bh: (maxB - minT) / px,
    items: objs.map((o, i) => {
      const props = {};
      FABRIC_EXTRA_PROPS.forEach(k => { if(!_CLIP_SKIP[k] && o[k] != null) props[k] = o[k]; });
      if(!props._svgSource && !o._rasterEdited){ const src = getSvgSource(o); if(src) props._svgSource = src; }
      if(o._partsEdited != null) props._partsEdited = o._partsEdited;
      return {
        json: o.type === 'image' ? null : o.toJSON(FABRIC_EXTRA_PROPS),
        imgEl: o.type === 'image' ? o.getElement() : null,
        dx: (rects[i].left - minL) / px, dy: (rects[i].top - minT) / px,
        mmW: o._mmW, mmH: o._mmH, angle: o.angle || 0, flipX: !!o.flipX, flipY: !!o.flipY,
        group: (o._userGroup && grpCount[o._userGroup] > 1) ? o._userGroup : null,
        props,
      };
    }),
  };
  if(!silent) toast(t('clipCopied', objs.length), 'info', 1500);
  return true;
}

function pasteClipboard(atMm, silent){
  const clip = _gsbClip;
  if(!clip || !clip.items.length) return;
  const n = clip.items.length;
  const px = displayPxPerMm;
  let spot = null, angleOverride = null, repack = false;
  // Plakken via het rechtermuismenu: op de plek van de muis als het daar past
  if(atMm && clip.bw <= state.sheet.w && clip.bh <= state.sheet.h){
    const x = Math.max(0, Math.min(state.sheet.w - clip.bw, atMm.x));
    const y = Math.max(0, Math.min(state.sheet.h - clip.bh, atMm.y));
    if(state.manualMode || !overlapsAny(x, y, clip.bw, clip.bh)) spot = { x, y };
  }
  if(!spot && n === 1){
    const it = clip.items[0];
    const pick = _dupPick(it.mmW, it.mmH, it.angle, it.props._originalId);
    if(!pick) return;
    spot = pick.spot; angleOverride = pick.angle; repack = !!pick.repack;
  }
  if(!spot) spot = ensureSpotOnAnySheet(clip.bw, clip.bh);
  if(!spot) return;

  pushUndo();
  const gmap = new Map();
  clip.items.forEach(it => { if(it.group && !gmap.has(it.group)) gmap.set(it.group, _newGroupId()); });

  const make = it => new Promise(res => {
    const finish = clone => {
      if(!clone){ res(null); return; }
      Object.keys(it.props).forEach(k => { clone[k] = it.props[k]; });
      clone._id = ++idCounter;
      delete clone._isFillTile;
      delete clone._userGroup;
      if(it.group) clone._userGroup = gmap.get(it.group);
      const angle = angleOverride != null ? angleOverride : it.angle;
      const x = spot.x + (n === 1 ? 0 : it.dx), y = spot.y + (n === 1 ? 0 : it.dy);
      clone.set({
        originX:'left', originY:'top', angle,
        flipX: it.flipX, flipY: it.flipY,
        scaleX: (it.mmW * px) / clone.width,
        scaleY: (it.mmH * px) / clone.height,
        left: x * px, top: y * px,
      });
      _dupAlign(clone, x, y);
      clone._mmW = it.mmW; clone._mmH = it.mmH;
      clone._mmLeft = x; clone._mmTop = y;
      if(clone._objects) clone._objects.forEach(c => { c.objectCaching = false; });
      attachObjListeners(clone);
      canvas.add(clone);
      res(clone);
    };
    if(it.imgEl) finish(new fabric.Image(it.imgEl, {}));
    else fabric.util.enlivenObjects([it.json], arr => finish(arr && arr[0]));
  });

  Promise.all(clip.items.map(make)).then(list => {
    const clones = list.filter(Boolean);
    if(repack){ repackAll({ silent:true, noUndo:true }); toast(t('dupRepacked'), 'info', 3500); }
    _expandingGroup = true;
    try { _selectObjects(clones); } finally { _expandingGroup = false; }
    _styleGroupSelection();
    autoExtendIfNeeded();
    renderItemList(); renderSelectedPanel(); updateInfoBar(); updateSummary();
    if(!silent) toast(t('clipPasted', clones.length), 'success', 1600);
  });
}

/* ── Rechtermuismenu op het vel ── */
let _ctxMenuEl = null;
function _closeCtxMenu(){ if(_ctxMenuEl){ _ctxMenuEl.remove(); _ctxMenuEl = null; } }
function _openCtxMenu(ev){
  _closeCtxMenu();
  const target = canvas.findTarget(ev, false);
  const act = canvas.getActiveObjects();
  if(target && target._mmW && !act.includes(target)){
    // rechtsklik op een niet-geselecteerd logo: dat logo (of zijn groep) selecteren
    const members = target._userGroup ? _groupMembers(target._userGroup) : [target];
    _expandingGroup = true;
    try { _selectObjects(members.length ? members : [target]); } finally { _expandingGroup = false; }
    _styleGroupSelection();
  } else if(!target){
    canvas.discardActiveObject(); canvas.requestRenderAll();
  }
  const sel = canvas.getActiveObjects().filter(o => o._mmW);
  const p = canvas.getPointer(ev);
  const atMm = { x: p.x / displayPxPerMm, y: p.y / displayPxPerMm };
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
  const mod = isMac ? '⌘' : 'Ctrl+';
  const isGroup = !!_selectionGroupId(sel);
  const single = sel.length === 1 ? sel[0] : null;
  const items = [];
  if(single && (single.type === 'image' || single.type === 'group')) items.push({ label: single._textParams ? t('editText') : t('ctxEdit'), run: () => actOnSelected('edit-logo') }, '-');
  items.push(
    { label: t('ctxCopy'),      key: mod + 'C', disabled: !sel.length, run: () => copySelection() },
    { label: t('ctxCut'),       key: mod + 'X', disabled: !sel.length, run: () => { if(copySelection(true)) _deleteActive(); } },
    { label: t('ctxPaste'),     key: mod + 'V', disabled: !_gsbClip,   run: () => pasteClipboard(atMm) },
    { label: t('ctxDuplicate'), key: mod + 'D', disabled: !sel.length, run: () => { if(sel.length === 1) duplicate(sel[0]); else if(copySelection(true)) pasteClipboard(null, true); } },
    '-'
  );
  if(sel.length > 1 && !isGroup) items.push({ label: t('groupLogos'), key: mod + 'G', run: groupSelected });
  if(sel.some(o => o._userGroup)) items.push({ label: t('ungroupLogos'), key: (isMac ? '⇧⌘' : 'Ctrl+Shift+') + 'G', run: ungroupSelected });
  if(items[items.length - 1] !== '-') items.push('-');
  items.push({ label: t('ctxDelete'), key: 'Del', disabled: !sel.length, danger: true, run: _deleteActive });

  const m = document.createElement('div');
  m.className = 'gsb-ctx-menu';
  m.setAttribute('role', 'menu');
  items.forEach(it => {
    if(it === '-'){ m.insertAdjacentHTML('beforeend', '<div class="gsb-ctx-sep"></div>'); return; }
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'gsb-ctx-item' + (it.danger ? ' danger' : '');
    b.disabled = !!it.disabled;
    b.setAttribute('role', 'menuitem');
    const lab = document.createElement('span'); lab.textContent = it.label; b.appendChild(lab);
    if(it.key){ const kb = document.createElement('kbd'); kb.textContent = it.key; b.appendChild(kb); }
    b.onclick = () => { _closeCtxMenu(); it.run(); };
    m.appendChild(b);
  });
  document.body.appendChild(m);
  const mw = m.offsetWidth, mh = m.offsetHeight;
  m.style.left = Math.max(8, Math.min(ev.clientX, window.innerWidth - mw - 8)) + 'px';
  m.style.top  = Math.max(8, Math.min(ev.clientY, window.innerHeight - mh - 8)) + 'px';
  _ctxMenuEl = m;
}
canvas.wrapperEl.addEventListener('contextmenu', ev => { ev.preventDefault(); _openCtxMenu(ev); });
document.addEventListener('mousedown', ev => { if(_ctxMenuEl && !_ctxMenuEl.contains(ev.target)) _closeCtxMenu(); }, true);
document.addEventListener('keydown', ev => { if(ev.key === 'Escape') _closeCtxMenu(); });
window.addEventListener('blur', _closeCtxMenu);
window.addEventListener('resize', _closeCtxMenu);
document.getElementById('canvasWrap')?.addEventListener('scroll', _closeCtxMenu, { passive: true });

/* =========================================================
   KEYBOARD
   ========================================================= */
document.addEventListener('keydown', e=>{
  const tag = (e.target.tagName||'').toLowerCase();
  if(tag === 'input' || tag === 'textarea') return;

  if(e.key === 'z' && (e.ctrlKey || e.metaKey) && !e.shiftKey){ e.preventDefault(); undo(); return; }
  if((e.key === 'z' && (e.ctrlKey || e.metaKey) && e.shiftKey) || (e.key === 'y' && (e.ctrlKey || e.metaKey))){ e.preventDefault(); redo(); return; }
  if(e.key === 'a' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); canvas.discardActiveObject(); canvas.getObjects().forEach(o=>canvas.setActiveObject(o, null, true)); canvas.requestRenderAll(); renderSelectedPanel(); return; }

  // v2.64.0: kopiëren / knippen / plakken / groeperen — niet terwijl een pop-up openstaat
  if((e.ctrlKey || e.metaKey) && !e.altKey && !_gsbModalOpen()){
    const k = (e.key || '').toLowerCase();
    if(k === 'c' && !(window.getSelection && String(window.getSelection()))){ if(copySelection()){ e.preventDefault(); } return; }
    if(k === 'x'){ if(copySelection(true)){ e.preventDefault(); _deleteActive(); } return; }
    if(k === 'v'){ if(_gsbClip){ e.preventDefault(); pasteClipboard(); } return; }
    if(k === 'g'){ e.preventDefault(); if(e.shiftKey) ungroupSelected(); else groupSelected(); return; }
  }

  if(e.key === '+' || e.key === '='){ e.preventDefault(); setZoom(state.zoom * 1.25); return; }
  if(e.key === '-' || e.key === '_'){ e.preventDefault(); setZoom(state.zoom / 1.25); return; }
  if(e.key === '0'){ e.preventDefault(); setZoom(1); return; }

  const obj = getSelectedObj();
  if(!obj) return;

  if(e.key === 'Delete' || e.key === 'Backspace'){
    e.preventDefault();
    if(obj.type === 'activeSelection'){
      const objs = obj._objects || [];
      objs.forEach(o => canvas.remove(o));
      canvas.requestRenderAll();
      canvas.discardActiveObject();
      renderItemList();
      renderSelectedPanel();
      updateInfoBar();
      updateSummary();
      pushUndo();
    } else {
      removeObj(obj);
    }
    return;
  }
  if(e.key === 'd' && (e.ctrlKey || e.metaKey)){ e.preventDefault(); duplicate(obj); return; }
  const nudge = e.shiftKey ? 5 : 1;
  let dx=0, dy=0;
  if(e.key === 'ArrowLeft')  dx = -nudge;
  if(e.key === 'ArrowRight') dx =  nudge;
  if(e.key === 'ArrowUp')    dy = -nudge;
  if(e.key === 'ArrowDown')  dy =  nudge;
  if((dx || dy) && obj.type === 'activeSelection'){
    e.preventDefault();
    pushUndo();
    obj.left += dx * displayPxPerMm;
    obj.top  += dy * displayPxPerMm;
    obj.setCoords();
    clampObjToSheet(obj);
    (obj._objects || []).forEach(_syncMemberMm);
    canvas.requestRenderAll();
    updateInfoBar();
    return;
  }
  if(dx || dy){
    e.preventDefault();
    obj._mmLeft = Math.max(0, Math.min(state.sheet.w - visMmW(obj), (obj._mmLeft||0) + dx));
    obj._mmTop  = Math.max(0, Math.min(state.sheet.h - visMmH(obj), (obj._mmTop||0)  + dy));
    obj.set({ left: obj._mmLeft * displayPxPerMm, top: obj._mmTop * displayPxPerMm });
    obj.setCoords();
    canvas.requestRenderAll();
    renderSelectedPanel();
    updateInfoBar();
    pushUndo();
  }
});

/* =========================================================
   LANGUAGE SWITCH
   ========================================================= */
function applyI18n(){
  document.documentElement.lang = state.lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.dataset.i18n;
    const val = I18N[state.lang][key];
    if(typeof val === 'string') el.textContent = val;
  });
  // Translate data-tip attributes (tooltips)
  document.querySelectorAll('[data-i18n-tip]').forEach(el=>{
    const key = el.dataset.i18nTip;
    const val = I18N[state.lang][key];
    if(typeof val === 'string') el.setAttribute('data-tip', val);
  });
  // Translate title attributes
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    const key = el.dataset.i18nTitle;
    const val = I18N[state.lang][key];
    if(typeof val === 'string') el.title = val;
  });
  // Translate placeholder attributes
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.dataset.i18nPlaceholder;
    const val = I18N[state.lang][key];
    if(typeof val === 'string') el.placeholder = val;
  });
  /* Upload tip with clickable link */
  const tipP = document.getElementById('uploadTipP');
  if(tipP){
    const tipText = I18N[state.lang].uploadTip || '';
    const linkText = I18N[state.lang].uploadTipLink || '';
    tipP.innerHTML = '';
    tipP.appendChild(document.createTextNode(tipText + ' '));
    const a = document.createElement('a');
    a.href = '#';
    a.className = 'tip-link';
    a.textContent = linkText;
    a.onclick = (e)=>{ e.preventDefault(); document.getElementById('infoPanelBackdrop').classList.add('open'); };
    tipP.appendChild(a);
  }
  renderSheetFormatPicker();
  renderSelectedPanel();
  renderItemList();
  updateInfoBar();
  updateSummary();
}

document.getElementById('langSwitch').addEventListener('click', e=>{
  if(e.target.tagName !== 'BUTTON') return;
  const lang = e.target.dataset.lang;
  if(!lang || !I18N[lang]) return;
  state.lang = lang;
  [...e.currentTarget.children].forEach(b=>b.classList.toggle('active', b.dataset.lang===lang));
  applyI18n();
});

/* =========================================================
   INIT
   ========================================================= */
window.addEventListener('resize', ()=>{ resizeSheet(); });

renderSheetFormatPicker();
toggleRulerVisibility();
resizeSheet();
updateInfoBar();
updateSummary();
renderSelectedPanel();
renderItemList();
syncGapUI();
applyI18n();
updateUndoRedoButtons();

/* =========================================================
   INFO PANEL
   ========================================================= */
document.getElementById('infoBtn').onclick = ()=>{
  document.getElementById('infoPanelBackdrop').classList.add('open');
};
document.getElementById('infoClose').onclick = ()=>{
  document.getElementById('infoPanelBackdrop').classList.remove('open');
};
document.getElementById('infoPanelBackdrop').onclick = (e)=>{
  if(e.target === e.currentTarget) e.currentTarget.classList.remove('open');
};

/* =========================================================
   GUIDED TOUR
   ========================================================= */
const TOUR_STEPS = [
  { target:'#projectTitleSection',        titleKey:'tourStepProjectTitle', bodyKey:'tourStepProjectBody', pos:'right' },
  { target:'.left .section:nth-child(2)', titleKey:'tourStep1Title', bodyKey:'tourStep1Body', pos:'right' },
  { target:'.left .section:nth-child(3)', titleKey:'tourStep2Title', bodyKey:'tourStep2Body', pos:'right' },
  { target:'#layoutGapSection',            titleKey:'tourStepLayoutGapTitle', bodyKey:'tourStepLayoutGapBody', pos:'right' },
  { target:'#itemListSection',            titleKey:'tourStepListTitle', bodyKey:'tourStepListBody', pos:'right' },
  { target:'.zoom-bar',                   titleKey:'tourStepZoomTitle', bodyKey:'tourStepZoomBody', pos:'below' },
  { target:'.canvas-bottom-bar',          titleKey:'tourStep6Title', bodyKey:'tourStep6Body', pos:'above' },
  { target:'#selectedSection',            titleKey:'tourStepSelTitle', bodyKey:'tourStepSelBody', pos:'left' },
  { target:'.right .section:nth-child(2)',titleKey:'tourStep5Title', bodyKey:'tourStep5Body', pos:'left' },
];

let tourIdx = -1;
const tourBackdrop  = document.getElementById('tourBackdrop');
const tourHighlight = document.getElementById('tourHighlight');
const tourTooltip   = document.getElementById('tourTooltip');
const tourTitle     = document.getElementById('tourStepTitle');
const tourBody      = document.getElementById('tourStepBody');
const tourStepNum   = document.getElementById('tourStepNum');
const tourNextBtn   = document.getElementById('tourNext');
const tourSkipBtn   = document.getElementById('tourSkip');

function showTourStep(idx){
  tourIdx = idx;
  if(idx >= TOUR_STEPS.length){ endTour(); return; }
  const step = TOUR_STEPS[idx];
  const el = document.querySelector(step.target);
  if(!el){ showTourStep(idx+1); return; }

  // Scroll the sidebar so the target element is visible before positioning
  el.scrollIntoView({ behavior:'smooth', block:'nearest', inline:'nearest' });

  // Use a small delay so scrollIntoView finishes and getBoundingClientRect is correct
  clearTimeout(showTourStep._scrollTimer);
  showTourStep._scrollTimer = setTimeout(()=> _positionTourStep(idx, step, el), 350);
}
function _positionTourStep(idx, step, el){
  const rect = el.getBoundingClientRect();
  const pad = 8;
  tourHighlight.style.left   = (rect.left - pad) + 'px';
  tourHighlight.style.top    = (rect.top - pad) + 'px';
  tourHighlight.style.width  = (rect.width + pad*2) + 'px';
  tourHighlight.style.height = (rect.height + pad*2) + 'px';

  tourTitle.textContent = t(step.titleKey);
  tourBody.textContent  = t(step.bodyKey);
  tourStepNum.textContent = `${idx+1} / ${TOUR_STEPS.length}`;
  tourNextBtn.textContent = idx === TOUR_STEPS.length - 1 ? t('tourFinish') : t('tourNext');

  // Position tooltip — reset all sides first
  const margin = 16;
  tourTooltip.style.left = 'auto';
  tourTooltip.style.right = 'auto';
  tourTooltip.style.top = 'auto';
  tourTooltip.style.bottom = 'auto';
  if(step.pos === 'right'){
    tourTooltip.style.left = (rect.right + margin) + 'px';
    tourTooltip.style.top  = rect.top + 'px';
  } else if(step.pos === 'left'){
    tourTooltip.style.right = (window.innerWidth - rect.left + margin) + 'px';
    tourTooltip.style.top  = rect.top + 'px';
  } else if(step.pos === 'above'){
    tourTooltip.style.left = rect.left + 'px';
    tourTooltip.style.bottom = (window.innerHeight - rect.top + margin) + 'px';
  } else { // below
    tourTooltip.style.left = rect.left + 'px';
    tourTooltip.style.top  = (rect.bottom + margin) + 'px';
  }

  // Clamp tooltip so it stays within the viewport
  requestAnimationFrame(()=>{
    const tr = tourTooltip.getBoundingClientRect();
    if(tr.bottom > window.innerHeight - 8){
      tourTooltip.style.top = Math.max(8, window.innerHeight - tr.height - 8) + 'px';
    }
    if(tr.right > window.innerWidth - 8){
      tourTooltip.style.left = Math.max(8, window.innerWidth - tr.width - 8) + 'px';
    }
  });
}

function startTour(){
  tourBackdrop.classList.add('open');
  showTourStep(0);
}
function endTour(){
  tourBackdrop.classList.remove('open');
  tourIdx = -1;
}

document.getElementById('tourBtn').onclick = startTour;
tourNextBtn.onclick = ()=> showTourStep(tourIdx + 1);
tourSkipBtn.onclick = endTour;
tourBackdrop.onclick = (e)=>{
  if(e.target === tourBackdrop) endTour();
};

/* =========================================================
   DRUKPROEF-GEGEVENS (alleen admin) — v2.60.0
   Transfer type + transfer kleur(en) (CMYK/PMS) onderaan de drukproef.
   Wordt bewaard in canvas_json._proofMeta (geen extra DB-kolom nodig).
   ========================================================= */
const PROOF_TRANSFER_TYPES = ['Premium DTF','Premium Stretch','Premium Stretch Blocker','Softshell','Industrial Wash'];
const PROOF_MAX_COLORS = 8;
let _proofMeta = { type:'', colors:[] };

function _pmClamp(v){ v = parseInt(v,10); return isNaN(v) ? 0 : Math.max(0, Math.min(100, v)); }
function _pmHex(c){
  const f = (v,k) => Math.round(255 * (1 - v/100) * (1 - k/100));
  const h = n => n.toString(16).padStart(2,'0');
  return '#' + h(f(c.c,c.k)) + h(f(c.m,c.k)) + h(f(c.y,c.k));
}
function _pmClean(m){
  const out = { type:'', colors:[], fullColor:false };
  if(m && typeof m === 'object'){
    if(PROOF_TRANSFER_TYPES.includes(m.type)) out.type = m.type;
    out.fullColor = m.fullColor === true;
    if(Array.isArray(m.colors)) out.colors = m.colors.slice(0, PROOF_MAX_COLORS).map(c => ({
      name: String((c && c.name) || '').slice(0,40),
      c:_pmClamp(c && c.c), m:_pmClamp(c && c.m), y:_pmClamp(c && c.y), k:_pmClamp(c && c.k),
      pms: String((c && c.pms) || '').slice(0,24),
      src: (c && c.src === 'vel') ? 'vel' : ''
    }));
  }
  return out;
}
function gsbProofMetaForSave(){
  const m = _pmClean(_proofMeta);
  return (m.type || m.colors.length || m.fullColor) ? m : null;
}
function gsbProofMetaLoad(m){
  _proofMeta = _pmClean(m);
  gsbProofMetaRender();
}
function gsbProofMetaSync(){
  const sec = document.getElementById('proofMetaSection');
  if(!sec) return;
  sec.style.display = (window.gsAuth && gsAuth.isAdmin) ? '' : 'none';
  gsbProofMetaRender();
}
window.gsbProofMetaSync = gsbProofMetaSync;

function gsbProofMetaRender(){
  const body = document.getElementById('proofMetaBody');
  if(!body || !(window.gsAuth && gsAuth.isAdmin)) return;
  const m = _proofMeta;
  const pills = PROOF_TRANSFER_TYPES.map((tp,i) =>
    `<button type="button" class="pm-pill${m.type===tp?' on':''}" data-pm-type="${i}" aria-pressed="${m.type===tp}">${escapeHtml(tp)}</button>`).join('');
  const rows = m.colors.map((c,i) => `
    <div class="pm-color" data-pm-i="${i}">
      <div class="pm-color-top">
        <span class="pm-swatch" style="background:${_pmHex(c)}"></span>
        <input type="text" class="pm-name" data-f="name" maxlength="40" aria-label="Kleurnaam" placeholder="Kleurnaam" value="${escapeHtml(c.name)}">
        ${c.src === 'vel' ? '<span class="pm-src" title="CMYK is berekend uit de schermkleur en dus een schatting — pas aan waar nodig">Uit vel · geschat</span>' : ''}
        <button type="button" class="pm-del" data-pm-del="${i}" aria-label="Kleur verwijderen">&times;</button>
      </div>
      <div class="pm-cmyk">
        <label>C<input type="number" min="0" max="100" data-f="c" value="${c.c}"></label>
        <label>M<input type="number" min="0" max="100" data-f="m" value="${c.m}"></label>
        <label>Y<input type="number" min="0" max="100" data-f="y" value="${c.y}"></label>
        <label>K<input type="number" min="0" max="100" data-f="k" value="${c.k}"></label>
        <label class="pm-pms">PMS<input type="text" maxlength="24" data-f="pms" placeholder="bijv. 144 C" value="${escapeHtml(c.pms)}"></label>
      </div>
    </div>`).join('');
  body.innerHTML = `
    <div class="pm-label">Transfer type</div>
    <div class="pm-pills">${pills}</div>
    <div class="pm-label" style="margin-top:12px">Transfer kleur</div>
    <label class="pm-full"><input type="checkbox" id="pmFull"${m.fullColor?' checked':''}> <span>Full colour (CMYK) — geen specifieke kleurcodes</span></label>
    ${m.fullColor ? '' : rows + `
    <div class="pm-actions">
      <button type="button" class="pm-add" id="pmAdd"${m.colors.length>=PROOF_MAX_COLORS?' disabled':''}>+ Kleur toevoegen</button>
      <button type="button" class="pm-add pm-pick${_pmPicking?' on':''}" id="pmPick"${(m.colors.length>=PROOF_MAX_COLORS && !_pmPicking)?' disabled':''}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z"/></svg>
        ${_pmPicking ? 'Klik op het vel… (Esc)' : 'Kleur selecteren'}
      </button>
    </div>`}
    <p class="pm-hint">Verschijnt onderaan de drukproef, boven de footer. Alleen zichtbaar voor admins.</p>`;
}


/* ── Pipet: kies een kleur uit het vel ──
   Leest het gerenderde canvas uit op het klikpunt (meest voorkomende kleur in
   een klein vlak, zodat anti-alias-randen de kleur niet vertekenen). Het
   resultaat is een RGB→CMYK-schatting; de admin kan die hierna aanpassen. */
let _pmPicking = false, _pmPickState = null;
function _pmPickAt(e){
  const lower = canvas.lowerCanvasEl;
  const rect = lower.getBoundingClientRect();
  const cx = Math.round((e.clientX - rect.left) * lower.width / rect.width);
  const cy = Math.round((e.clientY - rect.top) * lower.height / rect.height);
  const R = 2, x0 = Math.max(0, cx - R), y0 = Math.max(0, cy - R);
  const w = Math.min(lower.width - x0, 2*R + 1), h = Math.min(lower.height - y0, 2*R + 1);
  if(w <= 0 || h <= 0) return null;
  const d = lower.getContext('2d').getImageData(x0, y0, w, h).data;
  const centre = lower.getContext('2d').getImageData(Math.min(Math.max(cx,0),lower.width-1), Math.min(Math.max(cy,0),lower.height-1), 1, 1).data;
  if(centre[3] < 200) return null;                    // geen logo op dit punt
  const counts = new Map();
  for(let p = 0; p < d.length; p += 4){
    if(d[p+3] < 200) continue;
    const key = d[p] + ',' + d[p+1] + ',' + d[p+2];
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  let best = null, bestN = 0;
  counts.forEach((n,k) => { if(n > bestN){ best = k; bestN = n; } });
  if(!best) return null;
  const [r,g,b] = best.split(',').map(Number);
  return { r, g, b };
}
function gsbProofPickStart(){
  if(_pmPicking) return;
  _pmPicking = true;
  const wrap = canvas.wrapperEl;
  _pmPickState = { cursor: canvas.defaultCursor, hover: canvas.hoverCursor, sel: canvas.selection };
  canvas.discardActiveObject(); canvas.selection = false;
  canvas.defaultCursor = canvas.hoverCursor = 'crosshair'; canvas.requestRenderAll();
  const block = ev => { ev.stopPropagation(); ev.preventDefault(); };
  const onDown = ev => {
    block(ev);
    let rgb = null;
    try { rgb = _pmPickAt(ev); } catch(err){ console.warn('[GSB Proof] Pipet:', err); }
    if(!rgb){ toast('Geen kleur op dit punt — klik op een gekleurd deel van een logo', 'warn'); return; }
    const cm = rgbToCmyk(rgb.r, rgb.g, rgb.b);
    _proofMeta.colors.push({ name:'', c:cm.c, m:cm.m, y:cm.y, k:cm.k, pms:'', src:'vel' });
    gsbProofPickStop();
    const names = document.querySelectorAll('#proofMetaBody .pm-name');
    if(names.length) names[names.length-1].focus();
    toast('Kleur gekozen: C' + cm.c + ' M' + cm.m + ' Y' + cm.y + ' K' + cm.k + ' (schatting)', 'success');
  };
  const onKey = ev => { if(ev.key === 'Escape') gsbProofPickStop(); };
  wrap.addEventListener('pointerdown', onDown, true);
  wrap.addEventListener('mousedown', block, true);
  wrap.addEventListener('touchstart', block, true);
  document.addEventListener('keydown', onKey);
  _pmPickState.off = () => {
    wrap.removeEventListener('pointerdown', onDown, true);
    wrap.removeEventListener('mousedown', block, true);
    wrap.removeEventListener('touchstart', block, true);
    document.removeEventListener('keydown', onKey);
  };
  gsbProofMetaRender();
}
function gsbProofPickStop(){
  if(!_pmPicking) return;
  _pmPicking = false;
  if(_pmPickState){
    _pmPickState.off && _pmPickState.off();
    canvas.defaultCursor = _pmPickState.cursor; canvas.hoverCursor = _pmPickState.hover; canvas.selection = _pmPickState.sel;
    canvas.requestRenderAll();
  }
  _pmPickState = null;
  gsbProofMetaRender();
}

(function initProofMetaUI(){
  const body = document.getElementById('proofMetaBody');
  if(!body) return;
  body.addEventListener('click', e => {
    const pill = e.target.closest('[data-pm-type]');
    if(pill){
      const tp = PROOF_TRANSFER_TYPES[+pill.dataset.pmType];
      _proofMeta.type = (_proofMeta.type === tp) ? '' : tp;
      gsbProofMetaRender(); return;
    }
    const del = e.target.closest('[data-pm-del]');
    if(del){ _proofMeta.colors.splice(+del.dataset.pmDel, 1); gsbProofMetaRender(); return; }
    if(e.target.closest('#pmPick')){ _pmPicking ? gsbProofPickStop() : gsbProofPickStart(); return; }
    if(e.target.id === 'pmAdd' && _proofMeta.colors.length < PROOF_MAX_COLORS){
      _proofMeta.colors.push({ name:'', c:0, m:0, y:0, k:0, pms:'' });
      gsbProofMetaRender();
      const last = body.querySelectorAll('.pm-name'); if(last.length) last[last.length-1].focus();
    }
  });
  body.addEventListener('change', e => {
    if(e.target.id === 'pmFull'){
      _proofMeta.fullColor = e.target.checked;
      if(e.target.checked) gsbProofPickStop();
      gsbProofMetaRender();
    }
  });
  // 'input' i.p.v. re-render: zo verliest een veld tijdens het typen de focus niet
  body.addEventListener('input', e => {
    const f = e.target.dataset && e.target.dataset.f;
    const row = e.target.closest('[data-pm-i]');
    if(!f || !row) return;
    const c = _proofMeta.colors[+row.dataset.pmI]; if(!c) return;
    if(f === 'name' || f === 'pms') c[f] = e.target.value.slice(0, f==='name'?40:24);
    else c[f] = _pmClamp(e.target.value);
    const sw = row.querySelector('.pm-swatch'); if(sw) sw.style.background = _pmHex(c);
  });
})();

// Transfer type + kleuren als PNG-blok (zwart, zelfde breedte als de footer)
// dat boven de footer komt. Eenheden = viewBox van de footer (992.13 breed).
async function gsbBuildProofInfo(pageWMm){
  if(!(window.gsAuth && gsAuth.isAdmin)) return null;
  const m = _pmClean(_proofMeta);
  const colors = m.fullColor ? [] : m.colors.filter(c => c.name || c.pms || c.c || c.m || c.y || c.k);
  if(!m.type && !colors.length && !m.fullColor) return null;

  let fam = '"Filson Soft", Nunito, Arial, sans-serif';
  try {
    // (document.fonts.check geeft true bij een onbekende familie, dus een eigen vlag)
    if(!window._gsbFilsonLoaded){
      const ff = new FontFace('Filson Soft', 'url(fonts/FilsonSoft-Bold.otf)', { weight:'700' });
      await ff.load(); document.fonts.add(ff); window._gsbFilsonLoaded = true;
    }
  } catch(e){ console.warn('[GSB Proof] Filson Soft niet geladen, fallback-font gebruikt:', e); }

  // M/MR = linker/rechter inktrand van de bestaande footer (D van 'Drukproef' en
  // de laatste S van TRANSFERPERS), gemeten in de footer-viewBox
  const U = 992.13, M = 57, MR = 940.1, LABEL_W = 108, CHIP = 30;
  const ftPxW = Math.round(pageWMm * 150 / 25.4), k = ftPxW / U;
  const mc = document.createElement('canvas').getContext('2d');
  const font = px => '700 ' + px + 'px ' + fam;
  const lines = colors.map(c => ({
    c, hex:_pmHex(c),
    // Met PMS-code: alleen naam + PMS (geen CMYK), verticaal gecentreerd t.o.v. het kleurblok
    l1: c.pms ? ((c.name ? c.name + ' · ' : '') + 'PMS ' + c.pms) : (c.name || 'Kleur'),
    l2: c.pms ? '' : 'C' + c.c + ' M' + c.m + ' Y' + c.y + ' K' + c.k
  }));
  // Layout (eerst meten, dan tekenen)
  let y = 22, typeY = 0, rows = [], cx, cy;
  if(m.type){ typeY = y; y += 28; }
  const colorsTop = y + (m.type ? 6 : 0);
  if(lines.length){
    y = colorsTop; cx = M + LABEL_W; cy = y;
    for(const ln of lines){
      mc.font = font(13); const w1 = mc.measureText(ln.l1).width;
      mc.font = font(10.5);  const w2 = ln.l2 ? mc.measureText(ln.l2).width : 0;
      const w = 40 + Math.max(w1, w2);
      if(cx + w > MR && cx > M + LABEL_W){ cx = M + LABEL_W; cy += 40; }
      rows.push({ ln, x:cx, y:cy }); cx += w + 30;
    }
    y = cy + CHIP;
  }
  if(m.fullColor){
    y = colorsTop + 28;
  }
  const lineY = y + 18;
  const hUnits = lineY + 8;
  const cv = document.createElement('canvas');
  cv.width = ftPxW; cv.height = Math.ceil(hUnits * k);
  const ctx = cv.getContext('2d');
  ctx.scale(k, k);
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, U, cv.height / k);
  ctx.textBaseline = 'alphabetic';
  if(m.type){
    ctx.fillStyle = '#b8bcc4'; ctx.font = font(12.5); ctx.fillText('Transfertype', M, typeY + 15);
    ctx.fillStyle = '#fff';    ctx.font = font(18); ctx.fillText(m.type, M + LABEL_W, typeY + 16);
  }
  if(rows.length){
    ctx.fillStyle = '#b8bcc4'; ctx.font = font(12.5); ctx.fillText('Transferkleur', M, colorsTop + 19);
    for(const r of rows){
      ctx.fillStyle = r.ln.hex; ctx.fillRect(r.x, r.y, CHIP, CHIP);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.strokeRect(r.x + .5, r.y + .5, CHIP - 1, CHIP - 1);
      if(r.ln.l2){
        ctx.fillStyle = '#fff';    ctx.font = font(13); ctx.fillText(r.ln.l1, r.x + 40, r.y + 12.5);
        ctx.fillStyle = '#d5d8de'; ctx.font = font(10.5);  ctx.fillText(r.ln.l2, r.x + 40, r.y + 26.5);
      } else {
        // PMS-kleur: één regel, verticaal in het midden van het kleurblok
        ctx.fillStyle = '#fff'; ctx.font = font(14);
        ctx.textBaseline = 'middle';
        ctx.fillText(r.ln.l1, r.x + 40, r.y + CHIP / 2);
        ctx.textBaseline = 'alphabetic';
      }
    }
  }
  if(m.fullColor){
    ctx.fillStyle = '#b8bcc4'; ctx.font = font(12.5); ctx.fillText('Transferkleur', M, colorsTop + 19);
    const fx = M + LABEL_W, fy = colorsTop + 1, S = 26;
    [['#00aeef'],['#ec008c'],['#fff200'],['#000000']].forEach((cc, n) => {
      ctx.fillStyle = cc[0]; ctx.fillRect(fx + n * (S + 5), fy, S, S);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.strokeRect(fx + n * (S + 5) + .5, fy + .5, S - 1, S - 1);
    });
    ctx.fillStyle = '#fff'; ctx.font = font(15);
    ctx.fillText('Full colour (CMYK)', fx + 4 * (S + 5) + 8, colorsTop + 19);
  }
  ctx.fillStyle = '#4a4a4a'; ctx.fillRect(M, lineY, MR - M, 0.8);
  return { canvas: cv, hMm: hUnits * pageWMm / U };
}

/* =========================================================
   AUTH INTEGRATION + PROJECT SAVE/LOAD
   ========================================================= */
let _currentProjectId = null;

// Called by login-ui.js when user clicks "Save current project"
window.gsbGetProjectData = function(){
  const objs = canvas.getObjects().filter(o => o._mmW);
  return {
    id: _currentProjectId,
    name: document.getElementById('projectTitleInput')?.value || 'Naamloos project',
    sheetFormat: state.sheetFormat,
    rollLengthM: state.rollLengthM,
    canvasJson: Object.assign(canvas.toJSON(FABRIC_EXTRA_PROPS), { _proofMeta: gsbProofMetaForSave() }),
    logoCount: new Set(objs.map(o => o._originalId)).size,
    sheetCount: 1,
  };
};

/* ── Offline project export/import ── */
window.gsbExportProject = function(){
  const data = window.gsbGetProjectData();
  const payload = {
    _gsb: true,
    version: '2.5.0',
    name: data.name,
    sheetFormat: data.sheetFormat,
    canvasJson: data.canvasJson,
    logoCount: data.logoCount,
    sheetCount: data.sheetCount,
    savedAt: new Date().toISOString(),
  };
  const json = JSON.stringify(payload);
  const blob = new Blob([json], { type:'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = (data.name || 'project').replace(/[^a-zA-Z0-9_\-\s]/g, '').trim().replace(/\s+/g, '-') || 'project';
  a.href = url;
  a.download = safeName + '.gsb';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  toast(t('toastProjectSavedFile'), 'success');
};

window.gsbImportProject = function(file){
  if(!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const data = JSON.parse(ev.target.result);
      if(!data._gsb || !data.canvasJson){
        toast(t('toastInvalidProject'), 'error');
        return;
      }
      window.gsbLoadProject({
        id: null,
        name: data.name || 'Geïmporteerd project',
        sheet_format: data.sheetFormat,
        roll_length_m: data.rollLengthM,
        canvas_json: data.canvasJson,
      });
    } catch(e){
      console.error('[GSB] Import error:', e);
      toast(t('toastFileReadError', e.message||'?'), 'error');
    }
  };
  reader.readAsText(file);
};

// Called by login-ui.js when loading a saved project
window.gsbLoadProject = function(project){
  if(!project) return;
  _currentProjectId = project.id;
  gsbProofMetaLoad(project.canvas_json && project.canvas_json._proofMeta);
  // Set project title
  const inp = document.getElementById('projectTitleInput');
  if(inp) inp.value = project.name || '';
  // Set format
  if(project.sheet_format && SHEET_FORMATS[project.sheet_format]){
    state.sheetFormat = project.sheet_format;
    document.querySelectorAll('#formatPicker .format-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.format === project.sheet_format);
    });
    const fmt = SHEET_FORMATS[project.sheet_format];
    state.sheet.w = fmt.w; state.sheet.h = fmt.h;
    resizeSheet();
  }
  // Load canvas state
  if(project.canvas_json && typeof project.canvas_json === 'object'){
    _isLoadingState = true;
    const jsonStr = JSON.stringify(project.canvas_json);
    canvas.loadFromJSON(jsonStr, () => {
      _isLoadingState = false;
      canvas.getObjects().forEach(o => {
        attachObjListeners(o);
        // Restore SVG source from store if available
        if(o._originalId && svgSourceStore.has(o._originalId) && !o._svgSource){
          o._svgSource = svgSourceStore.get(o._originalId);
        }
      });
      // Rollengte herstellen (v2.55.1) — en ALTIJD defensief verlengen tot
      // alle content past: oudere projecten sloegen de rollengte niet op,
      // waardoor het vel op 1m stond terwijl logo's tot ver daarbuiten
      // lagen — met een te korte drukproef/print als gevolg.
      const fmtNow = SHEET_FORMATS[state.sheetFormat];
      if(fmtNow && fmtNow.isDTF){
        let needM = project.roll_length_m || 1;
        let maxBottom = 0;
        canvas.getObjects().forEach(o => {
          if(!o._mmW) return;
          const ang = ((o.angle || 0) % 360 + 360) % 360;
          const visH = (Math.abs(ang - 90) < 1 || Math.abs(ang - 270) < 1) ? o._mmW : o._mmH;
          maxBottom = Math.max(maxBottom, (o._mmTop || 0) + visH);
        });
        needM = Math.max(needM, Math.ceil(maxBottom / 1000 * 10) / 10);
        if(needM > state.rollLengthM){
          state.rollLengthM = needM;
          state.sheet.h = needM * 1000;
          const rli = document.getElementById('rollLengthInput');
          if(rli) rli.value = needM;
          resizeSheet();
        }
      }
      canvas.requestRenderAll();
      renderItemList();
      updateInfoBar();
      updateSummary();
      pushUndo();
      toast(`Project "${project.name}" geladen`, 'success');
    }, (o, obj) => {
      // reviver: restore custom props
    });
  }
};

window.gsbSetProjectId = function(id){ _currentProjectId = id; };

// Apply user preferences after login
if(window.gsAuth){
  gsAuth.onReady(() => {
    gsbProofMetaSync();
    const p = gsAuth.profile;
    if(!p) return;
    // Apply preferred unit
    if(p.preferred_unit && p.preferred_unit !== state.unit){
      state.unit = p.preferred_unit;
      document.querySelectorAll('#unitToggle button').forEach(b => {
        b.classList.toggle('active', b.dataset.unit === p.preferred_unit);
      });
      syncGapUI();
    }
    // Apply preferred language
    if(p.preferred_lang && p.preferred_lang !== state.lang){
      state.lang = p.preferred_lang;
      applyI18n();
      document.querySelectorAll('#langSwitch button').forEach(b => {
        b.classList.toggle('active', b.dataset.lang === p.preferred_lang);
      });
    }
    // Re-render format picker now that role is known (for role-gated formats like dtf32)
    renderSheetFormatPicker();
  });
}

// Log exports for usage tracking
const _origExportPdf = typeof exportPdf === 'function' ? exportPdf : null;
if(_origExportPdf){
  // Wrap exportPdf to log usage (non-blocking)
  // Note: exportPdf is called directly by onclick, so we hook via the button
  const expBtn = document.getElementById('exportBtn');
  if(expBtn){
    const origClick = expBtn.onclick;
    expBtn.onclick = function(e){
      if(window.gsAuth?.logUsage) gsAuth.logUsage('export_pdf', { format: state.sheetFormat });
      if(origClick) return origClick.call(this, e);
    };
  }
}

// Initialize auth on page load
if(window.gsAuth){
  gsAuth.init();
} else {
  // No auth available — show app directly
  const app = document.getElementById('appContainer');
  if(app) app.style.display = '';
}

/* ── Expose functions for external scripts (text-editor.js etc.) ── */
window.toast = toast;
window.loadSvg = loadSvg;
window._gsbCanvas = canvas;
window._displayPxPerMm = displayPxPerMm;
window.attachObjListeners = attachObjListeners;
window.syncMmFromPx = syncMmFromPx;
window.renderItemList = renderItemList;
window.renderSelectedPanel = renderSelectedPanel;
window.pushUndo = pushUndo;
window.autoCropSvg = autoCropSvg;

