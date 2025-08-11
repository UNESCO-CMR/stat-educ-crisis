//Menu object creation
            oCMenu=new makeCM("oCMenu") //Making the menu object. Argument: menuname
            oCMenu.frames = 0
            //Menu properties   
            oCMenu.pxBetween =0
            oCMenu.fromTop=6
            oCMenu.rows=1 
            oCMenu.offlineRoot="" 
            oCMenu.onlineRoot="" 
            oCMenu.resizeCheck=1
            oCMenu.wait=300 
            oCMenu.fillImg="image/cm_fill.gif"
            oCMenu.zIndex=400
            oCMenu.menuPlacement=0  // permet de contr�ler (ou bloquer) la position � gauche pour �viter
                                    // dans notre cas, que le menu ne se superpose pas au logo
            
            //Background bar properties
            oCMenu.useBar=0         // 1 affiche la barre de menu, 0 la cache
            oCMenu.barWidth="100%"
            oCMenu.barHeight=50     // modifie la hauteur de la barre de menu
            oCMenu.barClass="clBar" // classe css pour la barre
            oCMenu.barX=0 
            oCMenu.barY=50
            oCMenu.barBorderX=0
            oCMenu.barBorderY=0
            oCMenu.barBorderClass=""
                                                    
            // Param�tres de cm_makeLevel(width, height, regClass, overClass, borderX, borderY, borderClass, rows, align, offsetX, offsetY, arrow, arrowWidth, arrowHeight, roundBorder)
            oCMenu.level[0]=new cm_makeLevel(90,21,"clT","clTover",1,1,"clB",0,"bottom",0,0,0,0,0);
            oCMenu.level[2]=new cm_makeLevel(110,22,"clS2","clS2over");
            oCMenu.level[3]=new cm_makeLevel(140,22);oCMenu.fromLeft=175;
            oCMenu.level[1]=new cm_makeLevel(102,22,"clS","clSover",1,1,"clB",0,"right",0,0,"client-side/image/menu_arrow.php",10,10);
oCMenu.makeMenu('1010','0','Accueil','accueil.php','','80');
oCMenu.makeMenu('1060','0','Choisir un Secteur','saisie_donnees.php?val=choix_sys_saisie','','130');
oCMenu.makeMenu('1020','0','Choix Etablissement','saisie_donnees.php?val=choix_etablissement','','130');
oCMenu.makeMenu('1030','0','Questionnaires','questionnaire.php','','130');
oCMenu.makeMenu('1050','0','Ajout Etablissement','saisie_donnees.php?val=new_etab&theme=101','','155');
oCMenu.makeMenu('1040','0','Quitter','?val=logout','','42');
oCMenu.makeMenu('19902','1030','Identification','questionnaire.php?theme=19902&type_ent_stat=1','','300');
oCMenu.makeMenu('20002','1030','Environnement sociologique','questionnaire.php?theme=20002&type_ent_stat=1','','300');
oCMenu.makeMenu('20102','1030','Données générale école','questionnaire.php?theme=20102&type_ent_stat=1','','300');
oCMenu.makeMenu('25302','1030','Données sur la santé sexuelle et de la réproduction','questionnaire.php?theme=25302&type_ent_stat=1','','300');
oCMenu.makeMenu('20202','1030','Caractéristiques des locaux','questionnaire.php?theme=20202&type_ent_stat=1','','300');
oCMenu.makeMenu('20302','1030','Mobiliers école','questionnaire.php?theme=20302&type_ent_stat=1','','300');
oCMenu.makeMenu('20402','1030','Equipements école','questionnaire.php?theme=20402&type_ent_stat=1','','300');
oCMenu.makeMenu('20602','1030','Dépenses et recettes','questionnaire.php?theme=20602&type_ent_stat=1','','300');
oCMenu.makeMenu('20702','1030','Personnel enseignant','questionnaire.php?theme=20702&type_ent_stat=1','','300');
oCMenu.makeMenu('20802','1030','Effectif age profession ','questionnaire.php?theme=20802&type_ent_stat=1','','300');
oCMenu.makeMenu('20902','1030','Effectif selon la distance parcourue','questionnaire.php?theme=20902&type_ent_stat=1','','300');
oCMenu.makeMenu('21002','1030','Effectif élèves en situation de handicap','questionnaire.php?theme=21002&type_ent_stat=1','','300');
oCMenu.makeMenu('21102','1030','Les écoles les plus proches','questionnaire.php?theme=21102&type_ent_stat=1','','300');
oCMenu.makeMenu('21202','1030','Distance école CEB et importance foyer coranique','questionnaire.php?theme=21202&type_ent_stat=1','','300');
oCMenu.makeMenu('21302','1030','Informations sur les COGES','questionnaire.php?theme=21302&type_ent_stat=1','','300');

//Leave this line - it constructs the menu
            oCMenu.construct();