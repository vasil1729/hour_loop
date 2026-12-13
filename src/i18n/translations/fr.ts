import type { TranslationEntry, TranslationKey } from '../types';

export const fr: Record<TranslationKey, TranslationEntry> = {
  'common.cancel': 'Annuler',
  'common.save': 'Enregistrer',
  'common.close': 'Fermer',
  'common.apply': 'Appliquer',
  'common.back': 'Retour',
  'common.delete': 'Supprimer',
  'common.deleting': 'Suppression…',
  'common.edit': 'Modifier',
  'common.clear': 'Effacer',
  'common.choose': 'Choisir',
  'common.change': 'Changer',
  'common.open': 'Ouvrir',
  'common.set': 'Définir',
  'common.notSet': 'Non défini',
  'common.off': 'Désactivé',
  'common.system': 'Système',
  'common.english': 'English',
  'common.russian': 'Русский',
  'common.arabic': 'العربية',
  'common.chinese': '中文',
  'common.turkish': 'Türkçe',
  'common.malayalam': 'മലയാളം',
  'common.italian': 'Italiano',
  'common.french': 'Français',
  'common.spanish': 'Español',
  'common.portuguese': 'Português',
  'common.persian': 'فارسی',
  'common.german': 'Deutsch',
  'common.sinhala': 'සිංහල',
  'common.tamil': 'தமிழ்',
  'common.indonesian': 'Bahasa Indonesia',
  'common.pleaseTryAgain': 'Veuillez réessayer.',
  'common.loading': 'Chargement…',
  'common.confirm': 'Confirmer',
  'common.loop': 'BOUCLE',
  'common.loops': 'BOUCLES',
  'common.doneCount': '{done}/{total} fait',
  'common.openCount': 'En attente : {count}',
  'common.completedCount': 'Terminées : {count}',
  'common.focused': 'Concentration',
  'common.status': 'Statut',
  'common.today': 'Aujourd’hui',
  'common.now': 'Maintenant',
  'common.target': 'Objectif',
  'common.less': 'Moins',
  'common.more': 'Plus',
  'common.tapADay': 'Touchez un jour',
  'common.version': 'Version {version}',
  'duration.minuteShort': ' min',
  'duration.hourShort': ' h',
  'app.openingDatabase': 'Ouverture de votre base de données locale…',
  'app.databaseBusyTitle': 'Base de données déjà ouverte',
  'app.databaseBusyBody':
    'Hour Loop est déjà ouvert dans un autre onglet ou une autre fenêtre. Fermez l’autre, puis rechargez cette page.',
  'app.databaseErrorTitle': 'Impossible d’ouvrir la base de données locale',
  'app.databaseErrorBody':
    'Veuillez recharger l’application. Détails : {message}',
  'app.reload': 'Recharger',

  'tabs.today': 'Minuteur',
  'tabs.tasks': 'Tâches',
  'tabs.history': 'Historique',
  'tabs.settings': 'Réglages',

  'timer.statusRunning': 'EN COURS',
  'today.eyebrow': 'AUJOURD’HUI',
  'today.daily': 'QUOTIDIEN',
  'today.openAction': 'Ouvrir →',
  'today.dailyOverview': 'Aperçu des tâches',
  'today.focusedToday': '{duration} de concentration aujourd’hui',
  'today.percentOfTarget': ' · {percent} % de l’objectif',
  'today.setTargets': ' · définissez des objectifs dans les réglages',
  'today.returnA11y':
    'Revenir à la boucle H{sequence}, {percent} % de l’objectif atteint',
  'today.statusTargetReached': 'OBJECTIF ATTEINT',
  'today.statusPaused': 'EN PAUSE',
  'today.statusInProgress': 'EN COURS',
  'today.continueFocus': 'Poursuivez votre boucle de concentration',
  'today.returnToLoop': 'Revenir à la boucle →',
  'today.pauseLoop': 'Mettre la boucle en pause',
  'today.resumeLoop': 'Reprendre la boucle',
  'today.readyTitle': 'Prêt pour une heure ?',
  'today.readyBody':
    'Démarrez une boucle, protégez votre attention et clôturez-la par un court journal.',
  'today.startLoop': 'Démarrer une boucle',
  'today.recentLoops': 'Boucles récentes',
  'today.history': 'Historique',
  'today.noClosedTitle': 'Aucune boucle terminée',
  'today.noClosedMessage': 'Votre première boucle terminée apparaîtra ici.',
  'today.couldNotPause': 'Impossible de mettre la boucle en pause',
  'today.couldNotResume': 'Impossible de reprendre la boucle',

  'history.eyebrow': 'JOURNAL',
  'history.title': 'Historique',
  'history.periodDay': 'Jour',
  'history.periodWeek': 'Semaine',
  'history.periodMonth': 'Mois',
  'history.previousPeriod': 'Période précédente ({period})',
  'history.nextPeriod': 'Période suivante ({period})',
  'history.selectedPeriod':
    'Période sélectionnée : {period} · {label}. Choisissez une autre date.',
  'history.backToToday': 'Revenir à aujourd’hui',
  'history.thisWeek': 'Cette semaine',
  'history.backToThisWeek': 'Revenir à cette semaine',
  'history.thisMonth': 'Ce mois-ci',
  'history.backToThisMonth': 'Revenir à ce mois-ci',
  'history.jumpToCurrent': 'Aller à la période actuelle',
  'history.openDayTimeline': 'Ouvrir l’aperçu des tâches',
  'history.loops': 'Boucles',
  'history.noLoopsTitle': 'Aucune boucle ce jour-là',
  'history.noLoopsMessage':
    'Les boucles terminées ou en cours qui ont chevauché ce jour apparaîtront ici.',
  'history.dailyBreakdown': 'Répartition quotidienne',
  'history.dailyMap': 'Carte quotidienne',
  'history.daysOnTarget': '{count} sur {total} jours dans l’objectif',
  'history.activeDays': {
    one: '{count} jour actif',
    other: '{count} jours actifs',
  },
  'history.activeDaysAvg': '{days} · moy. {duration}/jour',
  'history.toGo': 'Encore {duration}',
  'history.defaultTargetPrefix': 'Objectif par défaut · ',
  'history.intended': '{actual} sur {target} prévus',
  'history.noDailyIntention':
    'Aucune intention quotidienne n’a été définie pour ce jour.',
  'history.ofIntention': 'DE L’INTENTION',
  'history.onTarget': 'DANS L’OBJECTIF',
  'history.view': 'Vue {label}',

  'tasks.eyebrow': 'RÉSERVE DE TÂCHES',
  'tasks.title': 'Tâches',
  'tasks.filterActive': 'Actives',
  'tasks.filterCompleted': 'Terminées',
  'tasks.filterAll': 'Toutes',
  'tasks.looseCapsules': 'CAPSULES LIBRES',
  'tasks.looseHint':
    'Les capsules libres ne sont liées à aucune tâche. Touchez pour terminer ; les capsules terminées restent visibles dans Terminées.',
  'tasks.completeCapsuleA11y': 'Terminer la capsule {text}',
  'tasks.noCompletedTitle': 'Aucune tâche terminée',
  'tasks.noTasksTitle': 'Aucune tâche',
  'tasks.noCompletedMessage': 'Terminez une tâche et elle apparaîtra ici.',
  'tasks.noTasksLooseMessage':
    'Les capsules libres sont affichées ci-dessus. Ajoutez un conteneur de tâche pour regrouper votre travail à venir.',
  'tasks.noTasksMessage':
    'Ajoutez un conteneur de tâche, décomposez-le en capsules et démarrez des boucles depuis une capsule.',
  'tasks.newTask': 'Nouvelle tâche',
  'tasks.addTaskA11y': 'Ajouter une tâche',
  'tasks.couldNotUpdateTask': 'Impossible de mettre à jour la tâche',
  'tasks.couldNotUpdateCapsule': 'Impossible de mettre à jour la capsule',
  'tasks.couldNotAddTask': 'Impossible d’ajouter la tâche',

  'task.notFoundTitle': 'Tâche introuvable',
  'task.unavailable': 'Cette tâche n’est pas disponible.',
  'task.noLongerExists': 'Cette tâche n’existe plus.',
  'task.couldNotLoad': 'Impossible de charger la tâche.',
  'task.focused': 'CONCENTRATION',
  'task.loopsCount': {
    one: '{count} boucle',
    other: '{count} boucles',
  },
  'task.capsules': 'CAPSULES',
  'task.hintArchived': 'Cette tâche est archivée.',
  'task.hintReopen': 'Rouvrez cette tâche pour démarrer une autre boucle.',
  'task.hintContainer':
    'Il s’agit d’un conteneur de tâche. Ouvrez une capsule pour démarrer une boucle.',
  'task.startLoop': 'Démarrer une boucle',
  'task.reopen': 'Rouvrir',
  'task.complete': 'Terminer',
  'task.addCapsule': 'Ajouter une capsule',
  'task.archive': 'Archiver',
  'task.capsulesSection': 'Capsules',
  'task.noCapsules': 'Aucune capsule pour l’instant.',
  'task.openCapsules': 'Capsules ouvertes',
  'task.completedCapsules': 'Capsules terminées',
  'task.openCapsulesHintSubtask':
    'Ouvrez les capsules de boucle de cette tâche et de ses capsules enfants. Touchez pour terminer.',
  'task.openCapsulesHintContainer':
    'Ouvrez les capsules de boucle des capsules enfants de ce conteneur. Touchez pour terminer.',
  'task.loopHistory': 'Historique des boucles',
  'task.noLoops': 'Aucune boucle n’a encore été associée à cette tâche.',
  'task.editTask': 'Modifier la tâche',
  'task.newCapsule': 'Nouvelle capsule',
  'task.archiveTitle': 'Archiver la tâche ?',
  'task.archiveMessage':
    'La tâche et ses capsules seront masquées de la réserve de tâches. Les boucles existantes restent dans l’historique.',
  'task.statusNotStarted': 'PAS COMMENCÉE',
  'task.statusInProgress': 'EN COURS',
  'task.statusCompleted': 'TERMINÉE',
  'task.statusArchived': 'ARCHIVÉE',
  'task.backA11y': 'Retour',
  'task.editA11y': 'Modifier la tâche',
  'task.couldNotUpdate': 'Impossible de mettre à jour la tâche',
  'task.couldNotSave': 'Impossible d’enregistrer la tâche',
  'task.couldNotAddCapsule': 'Impossible d’ajouter la capsule',
  'task.couldNotUpdateCapsule': 'Impossible de mettre à jour la capsule',
  'task.couldNotArchive': 'Impossible d’archiver la tâche',
  'task.archivedCapsules': 'Capsules archivées',
  'task.archivedCapsulesHint': 'Les capsules retirées d’une boucle restent ici jusqu’à leur suppression définitive.',
  'task.deleteArchivedTitle': 'Supprimer la capsule archivée ?',
  'task.deleteArchivedMessage': '« {text} » sera définitivement supprimé. Cette action est irréversible.',
  'task.couldNotDeleteArchivedCapsule': 'Impossible de supprimer la capsule archivée',

  'taskForm.under': 'Sous {parent}',
  'taskForm.titlePlaceholder': 'Titre de la tâche',
  'taskForm.descriptionPlaceholder': 'Description (facultative)',
  'taskPicker.title': 'Choisir une capsule de tâche',
  'taskPicker.none': 'Aucune capsule de tâche (les capsules de boucle restent libres)',
  'taskPicker.closeA11y': 'Fermer le sélecteur de tâche',
  'taskPicker.empty': 'Aucune capsule. Ajoutez d’abord une capsule à une tâche.',

  'loopItem.currentFocusA11y': '{text}, concentration actuelle',
  'loopItem.focusA11y': 'Se concentrer sur {text}',
  'archivedCapsule.deleteA11y': 'Supprimer définitivement {text}',
  'loopItem.removeA11y': 'Supprimer {text}',
  'loopItem.markDone': 'Marquer {text} comme terminée',
  'loopItem.markNotDone': 'Marquer {text} comme non terminée',
  'taskRow.completedA11y': '{title}, terminée',
  'taskRow.collapse': 'Réduire les capsules',
  'taskRow.expand': 'Développer les capsules',
  'taskRow.markComplete': 'Marquer {title} comme terminée',
  'taskRow.inProgress': 'En cours',

  'loopStart.title': 'Démarrer une boucle',
  'loopStart.capsules': 'CAPSULES',
  'loopStart.capsulesHelper':
    'Décomposez cette boucle en quelques capsules concrètes.',
  'loopStart.addPlaceholder': 'Ajouter une capsule…',
  'loopStart.addA11y': 'Ajouter une capsule',
  'loopStart.carryInFrom': 'REPRIS DE H{sequence}',
  'loopStart.carryAllDone': 'Tout a été fait dans la boucle précédente.',
  'loopStart.carryHint':
    'Touchez un élément inachevé pour le reprendre dans cette boucle.',
  'loopStart.taskCapsule': 'CAPSULE DE TÂCHE (FACULTATIVE)',
  'loopStart.chooseTaskA11y': 'Choisir une capsule de tâche pour cette boucle',
  'loopStart.noTaskCapsule': 'Aucune capsule de tâche (capsules de boucle libres)',
  'loopStart.taskCapsuleHint':
    'Les capsules de boucle sont regroupées sous cette capsule de tâche.',
  'loopStart.noTaskCapsuleHint':
    'Aucune capsule de tâche — les nouvelles capsules de boucle restent libres et apparaissent dans Tâches.',
  'loopStart.addSuggested': 'Ajouter le report suggéré',
  'loopStart.previousRollForward': 'Ajouter le report précédent : {text}',
  'loopStart.looseCapsules': 'CAPSULES LIBRES',
  'loopStart.looseHint':
    'Issues de boucles sans capsule de tâche. Touchez pour en ajouter une à cette boucle.',
  'loopStart.target': 'OBJECTIF',
  'loopStart.custom': 'Personnalisé',
  'loopStart.min': 'min',
  'loopStart.willRun': 'Cette boucle durera',
  'loopStart.minutes': {
    one: '{count} minute',
    other: '{count} minutes',
  },
  'loopStart.start': 'Démarrer la boucle',
  'loopStart.couldNotStart': 'Impossible de démarrer la boucle',

  'loopActive.recovering': 'Récupération de votre boucle…',
  'loopActive.noLoopTitle': 'Aucune boucle en cours',
  'loopActive.noLoopMessage':
    'Démarrez une boucle lorsque vous êtes prêt à vous concentrer.',
  'loopActive.start': 'Démarrer une boucle',
  'loopActive.statusTargetReached': 'OBJECTIF ATTEINT',
  'loopActive.statusPaused': 'EN PAUSE',
  'loopActive.statusFocusing': 'EN CONCENTRATION',
  'loopActive.now': 'MAINTENANT',
  'loopActive.capsules': 'CAPSULES',
  'loopActive.hint':
    'Touchez pour changer · glissez à droite pour terminer · glissez à gauche pour supprimer',
  'loopActive.archiveCapsuleA11y': 'Archiver {text}',
  'loopActive.focus': 'INTENTION',
  'loopActive.carryIn': 'REPRIS',
  'loopActive.delete': 'Supprimer la boucle',
  'loopActive.deleteTitle': 'Supprimer H{sequence} ?',
  'loopActive.deleteMessage':
    'Cette action supprime définitivement cette boucle et {duration} de concentration enregistrée. Elle est irréversible.',
  'loopActive.couldNotUpdateCapsule': 'Impossible de mettre à jour la capsule',
  'loopActive.couldNotSetCurrent':
    'Impossible de définir la capsule actuelle',
  'loopActive.couldNotStop': 'Impossible d’arrêter la boucle',
  'loopActive.updateFailed': 'Échec de la mise à jour de la boucle',
  'loopActive.couldNotDelete': 'Impossible de supprimer la boucle',

  'clock.target': 'objectif {time}',
  'clock.remaining': 'Encore {duration}',
  'clock.reached': 'Objectif atteint',
  'clock.a11y':
    'Progression de la boucle. {elapsed} de concentration sur un objectif de {target}.',

  'loopControls.pause': 'Pause',
  'loopControls.resume': 'Reprendre',
  'loopControls.stop': 'Arrêter',
  'loopControls.close': 'Clôturer la boucle',
  'loopControls.backToToday': 'Revenir à aujourd’hui',

  'timerProgress.reached': 'Objectif atteint',
  'timerProgress.remaining': 'Encore {duration}',
  'timerDisplay.target': 'objectif {time}',
  'timerDisplay.elapsedA11y':
    '{hours} heures, {minutes} minutes et {seconds} secondes écoulées',

  'loopComplete.loading': 'Préparation de votre journal…',
  'loopComplete.notFound': 'Boucle introuvable',
  'loopComplete.unavailable': 'Cette boucle n’est plus disponible.',
  'loopComplete.eyebrow': 'CLÔTURE DE LA BOUCLE',
  'loopComplete.alreadyComplete':
    'Cette boucle est déjà terminée. Son journal est affiché ci-dessous.',
  'loopComplete.targetReachedNotice':
    'Objectif atteint. Le minuteur s’est arrêté à votre objectif.',
  'loopComplete.capsules': 'CAPSULES',
  'loopComplete.focus': 'INTENTION',
  'loopComplete.focusPlaceholder': 'À quoi servait cette boucle ?',
  'loopComplete.carryIn': 'REPRIS',
  'loopComplete.carryInPlaceholder': 'Ce que vous avez apporté à la boucle',
  'loopComplete.done': 'FAIT',
  'loopComplete.donePlaceholder': 'Qu’avez-vous réellement accompli ?',
  'loopComplete.rollForward': 'À REPORTER',
  'loopComplete.rollForwardPlaceholder':
    'Que devrait reprendre la prochaine boucle ?',
  'loopComplete.rollForwardCapsule':
    'CAPSULE À REPORTER (FACULTATIVE)',
  'loopComplete.chooseFollowUpA11y': 'Choisir une capsule de suivi',
  'loopComplete.noCapsuleLinked': 'Aucune capsule liée',
  'loopComplete.note': 'NOTE',
  'loopComplete.notePlaceholder': 'Quelque chose à retenir ?',
  'loopComplete.linkFollowUp': 'Lier une capsule de suivi',
  'loopComplete.noFollowUp': 'Aucune capsule de suivi',
  'loopComplete.backToToday': 'Retour au minuteur',
  'loopComplete.saveClose': 'Enregistrer et clôturer la boucle',
  'loopComplete.keepLooping': 'Continuer la boucle',
  'loopComplete.delete': 'Supprimer la boucle',
  'loopComplete.deleteTitle': 'Supprimer H{sequence} ?',
  'loopComplete.deleteMessage':
    'Cette action supprime définitivement cette boucle et {duration} de concentration enregistrée. Elle est irréversible.',
  'loopComplete.couldNotUpdateCapsule': 'Impossible de mettre à jour la capsule',
  'loopComplete.couldNotResume': 'Impossible de reprendre la boucle',
  'loopComplete.couldNotClose': 'Impossible de clôturer la boucle',
  'loopComplete.couldNotDelete': 'Impossible de supprimer la boucle',

  'loopDetail.notFound': 'Boucle introuvable',
  'loopDetail.unavailable': 'Cette boucle n’est pas disponible.',
  'loopDetail.back': '‹ Retour',
  'loopDetail.focused': 'Concentration',
  'loopDetail.target': 'Objectif',
  'loopDetail.status': 'Statut',
  'loopDetail.capsules': 'CAPSULES',
  'loopDetail.delete': 'Supprimer la boucle',
  'loopDetail.deleteTitle': 'Supprimer H{sequence} ?',
  'loopDetail.deleteMessage':
    'Cette action supprime définitivement cette boucle et {duration} de concentration enregistrée. Elle est irréversible.',
  'loopDetail.deleteActiveNote': ' La boucle active sera abandonnée.',
  'loopDetail.couldNotDelete': 'Impossible de supprimer la boucle',

  'day.eyebrow': 'APERÇU DES TÂCHES',
  'day.chooseDate': 'Choisir une date',
  'day.previous': 'Jour précédent',
  'day.next': 'Jour suivant',
  'day.jumpToday': 'Aller à aujourd’hui',
  'day.today': 'Aujourd’hui',
  'day.focused': '{duration} de concentration',
  'day.noCapsuleTitle': 'Aucun temps de capsule pour l’instant',
  'day.noPeriodCapsuleTitle': 'Aucun temps de capsule sur cette période',
  'day.noCapsuleMessage':
    'Le temps consacré aux capsules pendant une boucle apparaîtra ici.',
  'day.noPeriodCapsuleMessage':
    'Le temps consacré aux capsules pendant une boucle apparaîtra ici.',
  'day.capsules': 'Capsules',
  'day.tasks': 'Tâches',
  'day.taskCapsulesCount': {
    one: '{count} capsule de tâche',
    other: '{count} capsules de tâche',
  },
  'day.capsuleCount': {
    one: '{count} capsule',
    other: '{count} capsules',
  },
  'day.selected': 'sélectionnée',
  'day.highlighted': 'mise en évidence',
  'day.selectedLabel': 'SÉLECTIONNÉE',
  'day.looseCapsule': 'Capsule libre',
  'day.clearHighlightA11y': 'Effacer la mise en évidence de la capsule',
  'day.clear': 'Effacer',
  'day.selectionHint':
    'Touchez une capsule ou un secteur pour mettre en évidence son temps.',
  'day.capsuleA11y': '{text}, {duration}{selected}',
  'day.timeline': 'Chronologie',
  'day.clock': 'Horloge',
  'day.scroll': 'Parcourir la journée',
  'day.jumpNow': 'Aller à maintenant',
  'day.jumpFirst': 'Aller à la première capsule',
  'day.focusedLabel': 'CONCENTRATION',
  'day.capsuleFallback': 'Capsule',
  'day.taskCapsuleFallback': 'Capsule de tâche',
  'day.looseCapsules': 'Capsules libres',
  'day.wedgeHint': 'Chaque secteur représente une capsule sur la journée de 24 heures.',
  'day.clockHint':
    'Horloge 24 heures · chaque secteur est une capsule. Touchez un secteur pour le mettre en évidence.',
  'day.clockHintSelected': 'Mise en évidence : {text} · {duration}',
  'day.back': 'Retour',

  'settings.eyebrow': 'PRÉFÉRENCES',
  'settings.title': 'Réglages',
  'settings.language': 'Langue',
  'settings.languageDescription':
    'Choisissez la langue de l’application. Système suit la langue de votre appareil.',
  'settings.languageRestart':
    'Les changements de mise en page de droite à gauche s’appliquent après le redémarrage de l’application.',
  'settings.defaultDuration': 'Durée de boucle par défaut',
  'settings.defaultDurationBody':
    'Les nouvelles boucles démarrent avec cet objectif. Les boucles existantes conservent l’objectif avec lequel elles ont été créées.',
  'settings.customMinutes': 'Minutes personnalisées',
  'settings.customMinutesValue': 'Personnalisée ({minutes} min)',
  'settings.applyCustom': 'Appliquer la durée personnalisée',
  'settings.todayAndMonth': 'Intentions',
  'settings.todayAndMonthBody':
    'Objectifs pour aujourd’hui et ce mois-ci. Les valeurs par défaut s’appliquent lorsqu’aucun objectif personnalisé n’est défini.',
  'settings.todayTarget': 'Objectif d’aujourd’hui',
  'settings.monthTarget': 'Objectif de ce mois-ci',
  'settings.defaultIntentions': 'Objectifs par défaut',
  'settings.defaultBadge': 'Par défaut',
  'settings.customBadge': 'Personnalisé',
  'settings.defaultIntentionsBody':
    'Utilisés lorsqu’un jour ou un mois n’a pas d’objectif personnalisé.',
  'settings.dailyTarget': 'Objectif quotidien',
  'settings.monthlyTarget': 'Objectif mensuel',
  'settings.theme': 'Thème',
  'settings.themeSystem': 'Système',
  'settings.themeLight': 'Clair',
  'settings.themeDark': 'Sombre',
  'settings.notifications': 'Notifications de boucle',
  'settings.notificationsBody':
    'Recevez une notification avant qu’une boucle en cours n’atteigne son objectif et au moment où elle l’atteint. Les boucles en pause ne déclenchent pas de notification.',
  'settings.earlyWarning': 'Alerte anticipée',
  'settings.earlyWarningBody':
    'Recevez une notification avant qu’une boucle en cours n’atteigne son objectif. Désactivé ne coupe que l’alerte anticipée.',
  'settings.alarmTiming': 'Réglage des alarmes',
  'settings.alarmTimingBody':
    'Si les alertes de boucle arrivent en retard, autorisez « Alarmes et rappels » pour Hour Loop dans les réglages Android.',
  'settings.openAlarmA11y': 'Ouvrir les réglages des alarmes Android',
  'settings.backup': 'Sauvegarde et restauration',
  'settings.backupBody':
    'Exportez une sauvegarde JSON lisible à conserver dans Fichiers, Drive ou à envoyer par e-mail. L’importation d’une sauvegarde remplace toutes les données actuellement présentes sur cet appareil.',
  'settings.export': 'Exporter les données',
  'settings.saveBackupDialog': 'Enregistrer la sauvegarde Hour Loop',
  'settings.import': 'Importer des données',
  'settings.about': 'À propos',
  'settings.howItWorks': 'Comment fonctionne Hour Loop',
  'settings.aboutBody':
    'Toutes les données sont stockées dans une base SQLite locale sur cet appareil. Les sauvegardes sont de simples fichiers JSON, que vous pouvez déplacer où vous voulez sans compte ni service cloud.',
  'settings.license':
    'Open source sous licence GNU Affero General Public License v3.0 ou toute version ultérieure.',
  'settings.changeTodayIntention': 'Modifier l’intention d’aujourd’hui',
  'settings.changeMonthIntention': 'Modifier l’intention de ce mois-ci',
  'settings.changeDefaultDaily': 'Modifier l’intention quotidienne par défaut',
  'settings.changeDefaultMonthly': 'Modifier l’intention mensuelle par défaut',
  'settings.couldNotSaveDuration': 'Impossible d’enregistrer la durée',
  'settings.couldNotSaveDefaultIntention':
    'Impossible d’enregistrer l’intention par défaut',
  'settings.couldNotSaveIntention': 'Impossible d’enregistrer l’intention',
  'settings.couldNotSaveTheme': 'Impossible d’enregistrer le thème',
  'settings.couldNotSaveLanguage': 'Impossible d’enregistrer la langue',
  'settings.notificationsBlocked': 'Les notifications sont bloquées',
  'settings.notificationsBlockedBody':
    'Activez les notifications pour Hour Loop dans les réglages de votre appareil, puis réessayez.',
  'settings.couldNotUpdateNotifications':
    'Impossible de mettre à jour les notifications',
  'settings.couldNotUpdateWarning':
    'Impossible de mettre à jour l’alerte anticipée',
  'settings.exportFailed': 'Échec de l’exportation',
  'settings.importFailed': 'Échec de l’importation',
  'settings.replaceTitle': 'Remplacer toutes les données ?',
  'settings.replaceBody':
    'Contenu de cette sauvegarde — tâches : {tasks}, boucles : {loops}, intervalles : {intervals}, éléments de liste : {items} et intentions : {intentions}.\n\nExportée le {date} depuis Hour Loop {version}.\n\nCela remplace toutes les données actuelles sur cet appareil.',
  'settings.replaceBodyPaused':
    ' Les boucles en cours seront restaurées en pause à l’heure de l’exportation.',
  'settings.replaceData': 'Remplacer les données',
  'settings.restoredTitle': 'Sauvegarde restaurée',
  'settings.restoredBody':
    'Tâches restaurées : {tasks} · Boucles : {loops} · Intervalles : {intervals} · Éléments de liste : {items} · Intentions : {intentions}.',
  'settings.restoredPaused': {
    one: ' {count} boucle en cours a été mise en pause à l’heure de l’exportation.',
    other: ' {count} boucles en cours ont été mises en pause à l’heure de l’exportation.',
  },
  'settings.couldNotRestore': 'Impossible de restaurer la sauvegarde',
  'settings.defaultMonthlyIntention': 'Intention mensuelle par défaut',
  'settings.defaultDailyIntention': 'Intention quotidienne par défaut',
  'settings.thisMonthIntention': 'Intention de ce mois-ci',
  'settings.todayIntention': 'Intention d’aujourd’hui',
  'settings.defaultHelper':
    'Touchez un préréglage pour l’ajouter. Effacer supprime l’objectif par défaut.',
  'settings.currentHelper':
    'Touchez un préréglage pour l’ajouter. Effacer supprime l’objectif actuel.',

  'intentionBar.a11y': 'Intention : {label}',
  'intentionBar.edit': 'Modifier',
  'intentionBar.set': 'Définir',
  'intentionBar.reached': 'Intention atteinte',
  'intentionBar.toGo': 'Encore {duration}',
  'intentionBar.defaultPrefix': 'Objectif par défaut · ',
  'intentionBar.empty': 'Définissez un objectif pour {period}.',
  'intentionEdit.target': 'OBJECTIF',
  'intentionEdit.helper': 'Touchez un préréglage pour l’ajouter à l’objectif.',
  'intentionEdit.placeholder': 'Saisir les minutes exactes',
  'intentionEdit.min': 'min',
  'intentionEdit.addPreset': 'Ajouter {value}',

  'daySummary.focused': 'CONCENTRATION',
  'daySummary.loop': 'BOUCLE',
  'daySummary.loops': 'BOUCLES',
  'daySummary.ofIntention': 'DE L’INTENTION',
  'daySummary.defaultPrefix': 'Objectif par défaut · ',
  'daySummary.intended': '{actual} sur {target} prévus',
  'daySummary.noIntention':
    'Aucune intention quotidienne n’a été définie pour ce jour.',

  'loopRow.hourLabel': 'Heure {count}',
  'loopRow.untitled': 'Boucle sans titre',
  'loopRow.paused': 'En pause',
  'loopRow.running': 'En cours',
  'loopRow.statusActive': 'en cours',
  'loopRow.statusPaused': 'en pause',
  'loopRow.statusCompleted': 'terminée',
  'loopRow.openA11y': 'Ouvrir la boucle H{sequence} : {title}',

  'weekBars.a11y': '{day}, {duration} de concentration',
  'monthHeatmap.a11y': '{day}, {duration} de concentration',

  'dayPicker.title': 'Aller à une date',
  'dayPicker.closeA11y': 'Fermer le sélecteur de date',
  'dayPicker.previousMonth': 'Mois précédent',
  'dayPicker.nextMonth': 'Mois suivant',
  'dayPicker.jumpToday': 'Aller à aujourd’hui',

  'timeline.title': 'JOURNAL DE SESSION',
  'timeline.started': 'Démarrage',
  'timeline.paused': 'Pause',
  'timeline.resumed': 'Reprise',
  'timeline.stopped': 'Arrêt',
  'timeline.now': 'Maintenant',
  'timeline.focused': 'de concentration',
  'timeline.pausedDuration': 'en pause',
  'timeline.a11y': '{event} à {time}{duration}',

  'notifications.channelName': 'Alertes de boucle',
  'notifications.channelDescription':
    'Alertes avant et au moment où une boucle de concentration atteint son objectif.',
  'notifications.targetTitle': 'Objectif atteint pour H{sequence}',
  'notifications.targetBody':
    'Vous avez atteint votre objectif. Continuez ou clôturez la boucle.',
  'notifications.earlyTitle': 'H{sequence} se termine bientôt',
  'notifications.earlyBody':
    'Il ne reste que {duration}. Terminez ou poursuivez.',
  'notifications.exactAlarmTitle': 'Gardez les alertes d’objectif à l’heure',
  'notifications.exactAlarmBody':
    'Android peut retarder les notifications d’objectif lorsque « Alarmes et rappels » est désactivé. Autorisez cette option pour Hour Loop afin que l’alerte arrive exactement à l’heure.',
  'notifications.notNow': 'Pas maintenant',
  'notifications.openSettings': 'Ouvrir les réglages',

  'errors.taskNeedsTitle': 'Une tâche doit avoir un titre.',
  'errors.loopAlreadyActive':
    'Une boucle est déjà active ou en pause. Terminez-la avant d’en démarrer une autre.',
  'errors.loopTaskNotSubtask':
    'Les boucles ne peuvent être démarrées que sur une capsule de tâche.',
  'errors.loopNotFound': 'Cette boucle est introuvable.',
  'errors.loopItemNotFound': 'Cette capsule est introuvable dans la boucle.',
  'errors.taskNotFound': 'Cette tâche est introuvable.',
  'errors.cannotPause':
    'Cette boucle ne peut pas être mise en pause pour le moment.',
  'errors.cannotResume':
    'Cette boucle ne peut pas être reprise pour le moment.',
  'errors.loopAlreadyComplete': 'Cette boucle est déjà terminée.',
  'errors.completedCapsuleCurrent':
    'Une capsule terminée ne peut pas être sélectionnée comme concentration actuelle.',
  'errors.cacheUnavailable':
    'Le répertoire de cache de l’application n’est pas disponible.',
  'errors.sharingUnavailable':
    'Le partage n’est pas disponible sur cet appareil.',
  'errors.noFileSelected': 'Aucun fichier n’a été sélectionné.',
  'errors.backupTooLarge':
    'Cette sauvegarde est trop volumineuse pour être importée.',
  'errors.backupChecklistUnsupported':
    'Cette sauvegarde contient des éléments de liste de boucle, mais cette version de l’application ne peut pas les restaurer.',
  'errors.backupInconsistent':
    'La sauvegarde contient des relations incohérentes.',
  'errors.invalidBackup':
    'Ce fichier n’est pas une sauvegarde Hour Loop valide.',
  'errors.taskMoveCycle':
    'Une tâche ne peut pas être déplacée sous elle-même ou sous l’une de ses propres capsules.',
  'assistant.open': 'Assistant',
  'assistant.title': 'Demandez à Hour Loop',
  'assistant.eyebrow': 'ASSISTANT IA',
  'assistant.back': 'Retour',
  'assistant.clear': 'Effacer la conversation',
  'assistant.clearTitle': 'Effacer la conversation ?',
  'assistant.clearBody':
    'Cela supprime la conversation de cette session sur cet appareil. Les boucles et les tâches enregistrées ne sont pas concernées.',
  'assistant.clearConfirm': 'Effacer',
  'assistant.emptyTitle': 'Comment puis-je vous aider ?',
  'assistant.emptyBody':
    'Posez des questions sur votre temps de concentration, vos tâches ou vos capsules. Les modifications et les changements de minuteur nécessitent toujours votre confirmation.',
  'assistant.scopeNote':
    'Hour Loop uniquement : les questions de culture générale et hors sujet sont refusées.',
  'assistant.scopeRefusal':
    'Je peux vous aider avec votre activité Hour Loop, vos sessions de concentration, vos tâches et votre productivité. Je ne peux pas répondre aux questions sans rapport.',
  'assistant.scopeMixed':
    'Je peux aider pour la partie Hour Loop, mais pas prendre en charge la demande sans rapport. Posez uniquement des questions sur vos données ou actions Hour Loop.',
  'assistant.scopeClarification':
    'Je ne peux aider que pour Hour Loop. Précisez la boucle, la tâche, la capsule ou la statistique de concentration concernée.',
  'assistant.privacyNote':
    'Les messages et le contexte sélectionné de l’application sont envoyés au fournisseur que vous avez configuré. L’assistant n’a jamais accès directement à la base de données, aux fichiers ni au shell.',
  'assistant.suggestStats':
    'Combien de temps ai-je passé en concentration aujourd’hui ?',
  'assistant.suggestActive': 'Sur quoi est-ce que je travaille ?',
  'assistant.suggestStart': 'Démarrer une boucle de 25 minutes',
  'assistant.suggestTasks': 'Afficher mes tâches',
  'assistant.placeholder': 'Demandez ou dites à Hour Loop…',
  'assistant.composerA11y': 'Écrire un message à l’assistant',
  'assistant.send': 'Envoyer le message',
  'assistant.stopA11y': 'Arrêter la génération',
  'assistant.thinking': 'Réflexion…',
  'assistant.you': 'Vous',
  'assistant.assistant': 'Assistant',
  'assistant.retry': 'Réessayer',
  'assistant.setupTitle': 'Configurer l’assistant',
  'assistant.setupBody':
    'Ajoutez votre propre clé API et votre modèle dans les réglages pour commencer à discuter.',
  'assistant.openSettings': 'Ouvrir les réglages',
  'assistant.errorHint':
    'Vous pouvez réessayer ou continuer à utiliser Hour Loop normalement.',
  'assistant.errorGeneric':
    'L’assistant n’a pas pu traiter cette demande.',
  'assistant.errorNoKey':
    'Ajoutez et enregistrez d’abord une clé API dans les réglages.',
  'assistant.errorCredentials':
    'La clé API n’a pas pu être lue dans le stockage sécurisé.',
  'assistant.errorUnavailable': 'L’assistant est désactivé dans les réglages.',
  'assistant.errorConfig':
    'La configuration de l’assistant n’est pas valide. Vérifiez les réglages.',
  'assistant.errorAuth':
    'Le fournisseur a refusé la clé API. Vérifiez-la dans les réglages.',
  'assistant.errorRateLimit':
    'Le fournisseur limite les requêtes. Réessayez plus tard.',
  'assistant.errorServer':
    'Le fournisseur a rencontré une erreur serveur. Réessayez plus tard.',
  'assistant.errorTimeout': 'La demande a expiré. Réessayez.',
  'assistant.errorNetwork':
    'Impossible de joindre le fournisseur. Vérifiez votre connexion et l’adresse du point de terminaison.',
  'assistant.errorCancelled': 'Génération arrêtée.',
  'assistant.errorMalformed': 'Le fournisseur a renvoyé une réponse invalide.',
  'assistant.errorUnsupported':
    'Ce modèle ne prend pas en charge l’action demandée. Essayez un autre modèle.',
  'assistant.errorRequest':
    'Le fournisseur a refusé la demande. Vérifiez votre modèle et vos réglages.',
  'assistant.errorEmpty': 'L’assistant a renvoyé une réponse vide.',
  'assistant.errorTooLong': 'Gardez les messages sous {max} caractères.',
  'assistant.errorActionPending':
    'Confirmez ou annulez d’abord l’action en attente.',
  'assistant.errorToolLimit':
    'L’assistant s’est arrêté après trop d’étapes. Essayez une demande plus simple.',
  'assistant.actionReady': 'Examinez l’action ci-dessous.',
  'assistant.actionRiskWrite': 'Modifie les données de l’application',
  'assistant.actionRiskTimer': 'Démarre ou modifie un vrai minuteur',
  'assistant.actionConfirm': 'Confirmer',
  'assistant.actionCancel': 'Annuler',
  'assistant.actionWorking': 'Application en cours…',
  'assistant.actionExecuted': 'Effectué',
  'assistant.actionFailed': 'Échec de l’action',
  'assistant.actionExpired':
    'Cette action a expiré. Demandez-en une nouvelle.',
  'assistant.actionCancelled': 'Action annulée.',
  'assistant.actionDismiss': 'Ignorer',
  'assistant.actionPendingTitle': 'Confirmer l’action',
  'assistant.actionOneAtATime':
    'Une seule action peut être confirmée à la fois.',
  'assistant.actionAlreadyHandled': 'Cette action a déjà été traitée.',
  'assistant.actionCreateTask': 'Créer la tâche « {title} ».',
  'assistant.actionCreateSubtask':
    'Créer la tâche « {title} » sous « {parent} ».',
  'assistant.actionUpdateTask': 'Mettre à jour la tâche « {title} ».',
  'assistant.actionMoveTask': 'Déplacer « {title} » sous « {parent} ».',
  'assistant.actionMoveTaskRoot': 'Déplacer « {title} » à la racine.',
  'assistant.actionCreateCapsule': 'Créer la capsule autonome « {text} ».',
  'assistant.actionAddCapsule': 'Ajouter la capsule « {text} » à H{sequence}.',
  'assistant.actionCompleteCapsule': 'Terminer la capsule « {text} ».',
  'assistant.actionPauseLoop': 'Mettre H{sequence} en pause.',
  'assistant.actionResumeLoop': 'Reprendre H{sequence}.',
  'assistant.actionCompleteLoop':
    'Terminer H{sequence} et enregistrer le journal.',
  'assistant.actionStartLoop': 'Démarrer une boucle de {duration} min.',
  'assistant.actionStartLoopFocus':
    'Démarrer une boucle de {duration} min pour « {focus} ».',
  'assistant.resultTaskCreated': 'Tâche créée.',
  'assistant.resultTaskUpdated': 'Tâche mise à jour.',
  'assistant.resultTaskMoved': 'Tâche déplacée.',
  'assistant.resultCapsuleCreated': 'Capsule créée.',
  'assistant.resultCapsuleAdded': 'Capsule ajoutée.',
  'assistant.resultCapsuleCompleted': 'Capsule terminée.',
  'assistant.resultLoopStarted':
    'H{sequence} démarrée pour {duration} min.',
  'assistant.resultLoopPaused': 'H{sequence} mise en pause.',
  'assistant.resultLoopResumed': 'H{sequence} reprise.',
  'assistant.resultLoopCompleted': 'H{sequence} terminée.',
  'assistant.detailDuration': 'Durée',
  'assistant.detailFocus': 'Intention',
  'assistant.detailTask': 'Tâche',
  'assistant.detailCapsules': 'Capsules',
  'assistant.detailTarget': 'Objectif',
  'assistant.detailTitle': 'Titre',
  'assistant.detailDescription': 'Description',
  'assistant.detailDone': 'Fait',
  'assistant.detailRollForward': 'À reporter',
  'assistant.detailNote': 'Note',
  'assistant.writesDisabled':
    'Les actions d’écriture et de minuteur sont désactivées dans les réglages.',

  'settings.assistant': 'Assistant IA',
  'settings.assistantBody':
    'Posez des questions sur vos données et gérez vos boucles en langage naturel. L’assistant est facultatif et utilise votre propre clé API de fournisseur.',
  'settings.assistantEnable': 'Activer l’assistant',
  'settings.assistantEnableBody':
    'Lorsque cette option est désactivée, aucune demande à l’assistant ne peut être envoyée.',
  'settings.assistantWrites':
    'Autoriser les actions d’écriture et de minuteur',
  'settings.assistantWritesBody':
    'Chaque modification nécessite toujours une confirmation explicite. Les actions destructrices ne sont jamais disponibles.',
  'settings.assistantProvider': 'Fournisseur',
  'settings.assistantProviderHint':
    'Utilisation de {provider}. Vous fournissez la clé API ; des frais et des limites du fournisseur peuvent s’appliquer.',
  'settings.assistantConnection': 'Connexion',
  'settings.assistantApiKey': 'Clé API',
  'settings.assistantApiKeyPlaceholder': 'Collez votre clé API',
  'settings.assistantApiKeySavedPlaceholder': 'Une clé est déjà enregistrée',
  'settings.assistantApiKeySaved':
    'Une clé est enregistrée dans le stockage sécurisé de l’appareil. Elle n’est jamais incluse dans les sauvegardes.',
  'settings.assistantApiKeyWeb':
    'Sur le web, la clé reste en mémoire et est effacée à la fermeture de cette page.',
  'settings.assistantApiKeyHelp':
    'La clé est conservée en dehors de la base de données de l’application et n’est envoyée qu’au fournisseur sélectionné.',
  'settings.assistantApiKeyWebHelp':
    'La clé est uniquement conservée en mémoire. Elle n’est jamais écrite dans le stockage du navigateur.',
  'settings.assistantGroqKeyHelp': 'Obtenez une clé API Groq gratuite',
  'settings.assistantModel': 'Modèle',
  'settings.assistantModelPlaceholder': 'Identifiant de modèle du fournisseur',
  'settings.assistantModelChoose': 'Choisir un modèle',
  'settings.modelPickerTitle': 'Choisir un modèle',
  'settings.modelPickerSearch': 'Rechercher des modèles',
  'settings.modelPickerRefresh': 'Actualiser la liste des modèles',
  'settings.modelPickerLoading': 'Chargement des modèles disponibles…',
  'settings.modelPickerEmpty':
    'Aucun modèle trouvé. Saisissez un identifiant de modèle ci-dessous.',
  'settings.modelPickerCustom': 'Identifiant de modèle personnalisé',
  'settings.modelPickerCustomPlaceholder':
    'Saisir l’identifiant du modèle',
  'settings.modelPickerUse': 'Utiliser le modèle',
  'settings.modelPickerNeedKey':
    'Saisissez ou enregistrez une clé API pour charger les modèles du fournisseur.',
  'settings.assistantBaseUrl': 'URL de base',
  'settings.assistantBaseUrlPlaceholder': 'https://example.com/v1',
  'settings.assistantSave': 'Enregistrer les réglages de l’assistant',
  'settings.assistantSaved': 'Réglages de l’assistant enregistrés.',
  'settings.assistantTest': 'Tester la connexion',
  'settings.assistantTesting': 'Test en cours…',
  'settings.assistantTestSuccess': 'Connexion réussie.',
  'settings.assistantClearKey': 'Effacer la clé enregistrée',
  'settings.assistantClearKeyTitle': 'Supprimer la clé API enregistrée ?',
  'settings.assistantClearKeyBody':
    'L’assistant cessera de fonctionner tant que vous n’aurez pas enregistré une nouvelle clé.',
  'settings.assistantClearKeyDone':
    'La clé API enregistrée a été supprimée.',
  'settings.assistantSaveFailed':
    'Impossible d’enregistrer les réglages de l’assistant.',
  'settings.assistantModelRequired': 'Saisissez un identifiant de modèle.',
  'settings.assistantKeyRequired': 'Saisissez une clé API.',
  'settings.assistantPermissions': 'Autorisations',
  'settings.assistantPermissionsBody':
    'La lecture de vos données est automatique. La création ou la mise à jour de tâches et de capsules, ainsi que le démarrage, la mise en pause, la reprise ou la clôture de boucles, nécessitent une confirmation distincte. La suppression, l’importation, la restauration et la réinitialisation ne sont pas disponibles.',
  'settings.assistantConversation': 'Historique de la conversation',
  'settings.assistantConversationBody':
    'L’historique de discussion est conservé en mémoire uniquement pour cette session de l’application. Il n’est jamais inclus dans les sauvegardes.',
  'settings.assistantConversationCleared': 'La conversation a été effacée.',
  'settings.assistantClearConversation': 'Effacer la conversation',
  'settings.assistantPrivacy': 'Confidentialité',
  'settings.assistantPrivacyBody':
    'Seuls vos messages et les données de l’application nécessaires à une demande sont envoyés au fournisseur que vous configurez. Des frais et des limites du fournisseur peuvent s’appliquer. Hour Loop ne fournit pas de service d’IA intégré gratuit.',
  'settings.assistantGroq': 'Groq',
  'settings.assistantOpenAI': 'OpenAI',
  'settings.assistantAnthropic': 'Anthropic',
  'settings.assistantGemini': 'Google Gemini',
  'settings.assistantOpenRouter': 'OpenRouter',
  'settings.assistantDeepSeek': 'DeepSeek',
  'settings.assistantOpenCode': 'OpenCode',
  'settings.assistantCustom': 'Personnalisé',
  'settings.assistantCustomHint':
    'Utilisez un point de terminaison HTTPS compatible OpenAI. La compatibilité n’est pas garantie du seul fait qu’un point de terminaison utilise cette appellation.',
  'settings.assistantCompatibilityNote':
    'Ce fournisseur utilise une couche de compatibilité OpenAI qui peut être en version bêta et prendre en charge moins de fonctionnalités. Si l’appel d’outils échoue, essayez un autre fournisseur ou modèle.',
  'settings.assistantOpenCodeHint':
    'Les modèles de chat gratuits d’OpenCode fonctionnent uniquement dans OpenCode. Utilisez un modèle payant ou un abonnement Go pour accéder à l’API.',

  'timer.taskOverview': 'APERÇU DES TÂCHES',
  'loopStart.needCapsule': 'Ajoutez au moins une capsule pour démarrer une boucle.',
  'loopStart.needCapsuleTitle': 'Ajoutez d’abord une capsule',
  'loopStart.needCapsuleBody':
    'Une boucle a besoin d’au moins une capsule. Ajoutez ce sur quoi vous allez travailler, puis démarrez la boucle.',
  'loopActive.currentHint':
    'Voici votre capsule actuelle. Touchez une autre capsule pour changer.',
  'loopActive.allDoneTitle': 'Toutes les capsules sont terminées',
  'loopActive.allDoneBody':
    'Ajoutez une nouvelle capsule ci-dessous pour continuer à vous concentrer, ou clôturez la boucle.',
  'loopActive.lastCapsuleTitle': 'Gardez au moins une capsule',
  'loopActive.lastCapsuleBody':
    'Ajoutez d’abord une autre capsule, puis vous pourrez supprimer celle-ci.',
  'settings.vibration': 'Vibration',
  'settings.vibrationBody':
    'Choisissez comment le téléphone vibre lorsqu’une boucle se termine.',
  'settings.vibrationLong': 'Longue',
  'settings.vibrationShort': 'Courte',
  'settings.sound': 'Son d’alerte',
  'settings.soundBody':
    'Choisissez le son des alertes de boucle. Le bouton de test vous permet de l’écouter maintenant.',
  'settings.soundDefault': 'Par défaut',
  'settings.soundChime': 'Carillon',
  'settings.testAlert': 'Tester l’alerte',
  'notifications.testTitle': 'Alerte de test Hour Loop',
  'notifications.testBody':
    'Si vous voyez et entendez ceci, les alertes de boucle fonctionnent.',
  'errors.loopNeedsCapsule': 'Une boucle a besoin d’au moins une capsule.',
  'errors.lastLoopCapsule':
    'Une boucle a besoin d’au moins une capsule. Ajoutez une nouvelle capsule avant de supprimer celle-ci.',
  'errors.missingCurrentCapsule':
    'Choisissez une capsule actuelle tant qu’il reste des capsules inachevées.',
  'assistant.privacyNoteOnDevice':
    'Les messages restent sur cet appareil. Le modèle n’a aucun accès direct à la base de données, aux fichiers ni au shell.',
  'assistant.setupOnDeviceBody':
    'Téléchargez un modèle sur l’appareil dans les Réglages pour utiliser l’assistant hors ligne.',
  'assistant.actionSwitchCapsule': 'Déplacer la concentration vers « {text} ».',
  'assistant.resultCapsuleCurrent': 'Concentration de la capsule mise à jour.',
  'assistant.actionSetIntention':
    'Définir l’objectif de concentration {period} sur {duration}.',
  'assistant.actionClearIntention': 'Effacer l’objectif de concentration {period}.',
  'assistant.resultIntentionUpdated': 'Objectif de concentration mis à jour.',
  'assistant.resultIntentionCleared': 'Objectif de concentration effacé.',
  'settings.assistantOnDevice': 'Sur l’appareil (hors ligne)',
  'settings.assistantOnDeviceHint':
    'Téléchargez un modèle une fois et exécutez-le entièrement hors ligne. Aucune clé API n’est utilisée pour la conversation sur l’appareil.',
  'settings.assistantOnDeviceWeb':
    'Les modèles sur l’appareil sont disponibles dans les versions Android.',
  'settings.edgeTierLight': '4 Go de RAM · LÉGER',
  'settings.edgeTierBalanced': '6 Go de RAM · ÉQUILIBRÉ',
  'settings.edgeRam': '{ram} Go de RAM',
  'settings.edgeContext': 'Contexte de {tokens}',
  'settings.edgeDownload': 'Télécharger',
  'settings.edgeCancel': 'Annuler',
  'settings.edgeDelete': 'Supprimer',
  'settings.edgeDeleteTitle': 'Supprimer {model} ?',
  'settings.edgeDeleteBody':
    'Cela libère {size}. Vous pourrez télécharger à nouveau le modèle plus tard.',
  'settings.edgeUse': 'Utiliser',
  'settings.edgeActive': 'ACTIF',
  'settings.edgeDownloading': 'Téléchargement : {percent} %',
  'settings.edgeVerifying': 'Vérification…',
  'settings.edgeDownloadFailed': 'Impossible de télécharger le modèle.',
  'settings.edgeStorageBody':
    'Espace libre insuffisant. Libérez au moins {size} et réessayez.',
  'settings.edgeChecksumFailed':
    'Le téléchargement a échoué à la vérification d’intégrité et a été supprimé.',
  'settings.edgeCellularTitle': 'Télécharger via les données mobiles ?',
  'settings.edgeCellularBody':
    'Ce modèle fait {size}. Le Wi-Fi est recommandé pour le premier téléchargement.',
  'settings.edgeActiveDeleted':
    'Le modèle actif sur l’appareil a été supprimé. Choisissez ou téléchargez un autre modèle.',
  'settings.edgeNoteQwen08':
    'Option la plus rapide ; idéale pour les appareils de 4 Go.',
  'settings.edgeNoteLfm':
    'Bonne compréhension des instructions sur les téléphones à faible RAM.',
  'settings.edgeNoteQwen2':
    'Meilleur équilibre entre précision des appels d’outils natifs et rapidité.',
  'settings.edgeNoteGemma':
    'Option la plus volumineuse. L’artefact Q4_K_M vérifié fait 3,11 Go, au-delà de l’objectif initial de 1,4–1,6 Go ; 8 Go de RAM sont recommandés.',
};
