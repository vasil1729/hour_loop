import type { TranslationEntry, TranslationKey } from '../types';

export const ml: Record<TranslationKey, TranslationEntry> = {
  'common.cancel': 'റദ്ദാക്കുക',
  'common.save': 'സംരക്ഷിക്കുക',
  'common.close': 'അടയ്ക്കുക',
  'common.apply': 'പ്രയോഗിക്കുക',
  'common.back': 'പിന്നോട്ട്',
  'common.delete': 'ഇല്ലാതാക്കുക',
  'common.deleting': 'ഇല്ലാതാക്കുന്നു…',
  'common.edit': 'തിരുത്തുക',
  'common.clear': 'മായ്ക്കുക',
  'common.choose': 'തിരഞ്ഞെടുക്കുക',
  'common.change': 'മാറ്റുക',
  'common.open': 'തുറക്കുക',
  'common.set': 'സെറ്റ് ചെയ്യുക',
  'common.notSet': 'സെറ്റ് ചെയ്തിട്ടില്ല',
  'common.off': 'ഓഫ്',
  'common.system': 'സിസ്റ്റം',
  'common.english': 'English',
  'common.russian': 'Русский',
  'common.arabic': 'العربية',
  'common.chinese': '中文',
  'common.turkish': 'Türkçe',
  'common.malayalam': 'മലയാളം',
  'common.sinhala': 'සිංහල',
  'common.tamil': 'தமிழ்',
  'common.indonesian': 'Bahasa Indonesia',
  'common.pleaseTryAgain': 'വീണ്ടും ശ്രമിക്കുക.',
  'common.loading': 'ലോഡ് ചെയ്യുന്നു…',
  'common.confirm': 'സ്ഥിരീകരിക്കുക',
  'common.loop': 'ലൂപ്പ്',
  'common.loops': 'ലൂപ്പുകൾ',
  'common.doneCount': '{done}/{total} പൂർത്തിയായി',
  'common.openCount': '{count} തുറന്നത്',
  'common.completedCount': '{count} പൂർത്തിയായി',
  'common.focused': 'ഫോക്കസ് ചെയ്തു',
  'common.status': 'നില',
  'common.today': 'ഇന്ന്',
  'common.now': 'ഇപ്പോൾ',
  'common.target': 'ലക്ഷ്യം',
  'common.less': 'കുറവ്',
  'common.more': 'കൂടുതൽ',
  'common.tapADay': 'ഒരു ദിവസം തൊടുക',
  'common.version': 'പതിപ്പ് {version}',
  'duration.minuteShort': 'മിനി.',
  'duration.hourShort': 'മണി.',
  'app.openingDatabase': 'പ്രാദേശിക ഡാറ്റാബേസ് തുറക്കുന്നു…',
  'app.databaseBusyTitle': 'ഡാറ്റാബേസ് ഇതിനകം തുറന്നിരിക്കുന്നു',
  'app.databaseBusyBody':
    'Hour Loop മറ്റൊരു ടാബിലോ വിൻഡോയിലോ ഇതിനകം തുറന്നിരിക്കുന്നു. മറ്റേത് അടച്ചതിന് ശേഷം ഈ പേജ് വീണ്ടും ലോഡ് ചെയ്യുക.',
  'app.databaseErrorTitle': 'പ്രാദേശിക ഡാറ്റാബേസ് തുറക്കാനായില്ല',
  'app.databaseErrorBody':
    'ആപ്പ് വീണ്ടും ലോഡ് ചെയ്യുക. വിശദാംശങ്ങൾ: {message}',
  'app.reload': 'വീണ്ടും ലോഡ് ചെയ്യുക',

  'tabs.today': 'ടൈമർ',
  'tabs.tasks': 'ടാസ്ക്കുകൾ',
  'tabs.history': 'ചരിത്രം',
  'tabs.settings': 'ക്രമീകരണങ്ങൾ',

  'timer.statusRunning': 'പ്രവർത്തിക്കുന്നു',
  'today.eyebrow': 'ഇന്ന്',
  'today.daily': 'ദൈനംദിനം',
  'today.openAction': 'തുറക്കുക →',
  'today.dailyOverview': 'ടാസ്ക് അവലോകനം',
  'today.focusedToday': 'ഇന്ന് {duration} ഫോക്കസ് ചെയ്തു',
  'today.percentOfTarget': ' · ലക്ഷ്യത്തിന്റെ {percent}%',
  'today.setTargets': ' · ക്രമീകരണങ്ങളിൽ ലക്ഷ്യങ്ങൾ സെറ്റ് ചെയ്യുക',
  'today.returnA11y':
    'H{sequence} ലൂപ്പിലേക്ക് മടങ്ങുക, ലക്ഷ്യത്തിന്റെ {percent}% പൂർത്തിയായി',
  'today.statusTargetReached': 'ലക്ഷ്യത്തിലെത്തി',
  'today.statusPaused': 'താൽക്കാലികമായി നിർത്തി',
  'today.statusInProgress': 'പുരോഗതിയിൽ',
  'today.continueFocus': 'നിങ്ങളുടെ ഫോക്കസ് ലൂപ്പ് തുടരുക',
  'today.returnToLoop': 'ലൂപ്പിലേക്ക് മടങ്ങുക →',
  'today.pauseLoop': 'ലൂപ്പ് താൽക്കാലികമായി നിർത്തുക',
  'today.resumeLoop': 'ലൂപ്പ് തുടരുക',
  'today.readyTitle': 'ഒരു മണിക്കൂറിന് തയ്യാറാണോ?',
  'today.readyBody':
    'ഒരു ലൂപ്പ് ആരംഭിച്ച് ശ്രദ്ധ സംരക്ഷിച്ച് ഒരു ചെറിയ കുറിപ്പോടെ അത് അവസാനിപ്പിക്കുക.',
  'today.startLoop': 'ഒരു ലൂപ്പ് ആരംഭിക്കുക',
  'today.recentLoops': 'സമീപകാല ലൂപ്പുകൾ',
  'today.history': 'ചരിത്രം',
  'today.noClosedTitle': 'ഇതുവരെ അടച്ച ലൂപ്പുകളില്ല',
  'today.noClosedMessage': 'നിങ്ങൾ പൂർത്തിയാക്കുന്ന ആദ്യ ലൂപ്പ് ഇവിടെ കാണാം.',
  'today.couldNotPause': 'ലൂപ്പ് താൽക്കാലികമായി നിർത്താനായില്ല',
  'today.couldNotResume': 'ലൂപ്പ് തുടരാനായില്ല',

  'history.eyebrow': 'ജേണൽ',
  'history.title': 'ചരിത്രം',
  'history.periodDay': 'ദിവസം',
  'history.periodWeek': 'ആഴ്ച',
  'history.periodMonth': 'മാസം',
  'history.previousPeriod': 'മുമ്പത്തെ {period}',
  'history.nextPeriod': 'അടുത്ത {period}',
  'history.selectedPeriod':
    'തിരഞ്ഞെടുത്ത {period}: {label}. മറ്റൊരു തീയതി തിരഞ്ഞെടുക്കുക.',
  'history.backToToday': 'ഇന്നത്തേക്ക് മടങ്ങുക',
  'history.thisWeek': 'ഈ ആഴ്ച',
  'history.backToThisWeek': 'ഈ ആഴ്ചയിലേക്ക് മടങ്ങുക',
  'history.thisMonth': 'ഈ മാസം',
  'history.backToThisMonth': 'ഈ മാസത്തിലേക്ക് മടങ്ങുക',
  'history.jumpToCurrent': 'നിലവിലെ കാലയളവിലേക്ക് പോകുക',
  'history.openDayTimeline': 'ടാസ്ക് അവലോകനം തുറക്കുക',
  'history.loops': 'ലൂപ്പുകൾ',
  'history.noLoopsTitle': 'ഈ ദിവസം ലൂപ്പുകളില്ല',
  'history.noLoopsMessage':
    'ഈ ദിവസവുമായി ബന്ധപ്പെട്ട പൂർത്തിയായതും പുരോഗതിയിലുള്ളതുമായ ലൂപ്പുകൾ ഇവിടെ കാണാം.',
  'history.dailyBreakdown': 'ദൈനംദിന വിശദാംശം',
  'history.dailyMap': 'ദൈനംദിന മാപ്പ്',
  'history.daysOnTarget': '{total} ദിവസങ്ങളിൽ {count} എണ്ണം ലക്ഷ്യത്തിൽ',
  'history.activeDays': '{count} സജീവ ദിവസം',
  'history.activeDaysAvg': '{days} · ശരാശരി {duration}/ദിവസം',
  'history.toGo': '{duration} ശേഷിക്കുന്നു',
  'history.defaultTargetPrefix': 'സ്ഥിരസ്ഥിത ലക്ഷ്യം · ',
  'history.intended': '{target} ലക്ഷ്യത്തിൽ {actual}',
  'history.noDailyIntention':
    'ഈ ദിവസത്തിന് ദൈനംദിന ഉദ്ദേശ്യം സെറ്റ് ചെയ്തിട്ടില്ല.',
  'history.ofIntention': 'ഉദ്ദേശ്യത്തിന്റെ',
  'history.onTarget': 'ലക്ഷ്യത്തിൽ',
  'history.view': '{label} കാഴ്ച',

  'tasks.eyebrow': 'ടാസ്ക് പൂൾ',
  'tasks.title': 'ടാസ്ക്കുകൾ',
  'tasks.filterActive': 'സജീവം',
  'tasks.filterCompleted': 'പൂർത്തിയായത്',
  'tasks.filterAll': 'എല്ലാം',
  'tasks.looseCapsules': 'സ്വതന്ത്ര ക്യാപ്സ്യൂളുകൾ',
  'tasks.looseHint':
    'സ്വതന്ത്ര ക്യാപ്സ്യൂളുകൾ ഒരു ടാസ്കിലും ഉൾപ്പെടുന്നില്ല. പൂർത്തിയാക്കാൻ തൊടുക; പൂർത്തിയായവ പൂർത്തിയായവയിൽ തുടരും.',
  'tasks.completeCapsuleA11y': '{text} ക്യാപ്സ്യൂൾ പൂർത്തിയാക്കുക',
  'tasks.noCompletedTitle': 'പൂർത്തിയായ ടാസ്ക്കുകളില്ല',
  'tasks.noTasksTitle': 'ഇതുവരെ ടാസ്ക്കുകളില്ല',
  'tasks.noCompletedMessage':
    'ഒരു ടാസ്ക് പൂർത്തിയാക്കിയാൽ അത് ഇവിടെ കാണാം.',
  'tasks.noTasksLooseMessage':
    'സ്വതന്ത്ര ക്യാപ്സ്യൂളുകൾ മുകളിൽ കാണിച്ചിരിക്കുന്നു. ഭാവി ജോലികൾ ഗ്രൂപ്പ് ചെയ്യാൻ ഒരു ടാസ്ക് കണ്ടെയ്നർ ചേർക്കുക.',
  'tasks.noTasksMessage':
    'ഒരു ടാസ്ക് കണ്ടെയ്നർ ചേർത്ത് അതിനെ ക്യാപ്സ്യൂളുകളാക്കി വിഭജിച്ച് ഒരു ക്യാപ്സ്യൂളിൽ നിന്ന് ലൂപ്പ് ആരംഭിക്കുക.',
  'tasks.newTask': 'പുതിയ ടാസ്ക്',
  'tasks.addTaskA11y': 'ടാസ്ക് ചേർക്കുക',
  'tasks.couldNotUpdateTask': 'ടാസ്ക് അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'tasks.couldNotUpdateCapsule': 'ക്യാപ്സ്യൂൾ അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'tasks.couldNotAddTask': 'ടാസ്ക് ചേർക്കാനായില്ല',

  'task.notFoundTitle': 'ടാസ്ക് കണ്ടെത്തിയില്ല',
  'task.unavailable': 'ഈ ടാസ്ക് ലഭ്യമല്ല.',
  'task.noLongerExists': 'ഈ ടാസ്ക് ഇപ്പോൾ നിലവിലില്ല.',
  'task.couldNotLoad': 'ടാസ്ക് ലോഡ് ചെയ്യാനായില്ല.',
  'task.focused': 'ഫോക്കസ് ചെയ്തു',
  'task.loopsCount': '{count} ലൂപ്പ്',
  'task.capsules': 'ക്യാപ്സ്യൂളുകൾ',
  'task.hintArchived': 'ഈ ടാസ്ക് ആർക്കൈവ് ചെയ്തിരിക്കുന്നു.',
  'task.hintReopen': 'മറ്റൊരു ലൂപ്പ് ആരംഭിക്കാൻ ഈ ടാസ്ക് വീണ്ടും തുറക്കുക.',
  'task.hintContainer':
    'ഇത് ഒരു ടാസ്ക് കണ്ടെയ്നറാണ്. ലൂപ്പ് ആരംഭിക്കാൻ ഒരു ക്യാപ്സ്യൂൾ തുറക്കുക.',
  'task.startLoop': 'ഒരു ലൂപ്പ് ആരംഭിക്കുക',
  'task.reopen': 'വീണ്ടും തുറക്കുക',
  'task.complete': 'പൂർത്തിയാക്കുക',
  'task.addCapsule': 'ക്യാപ്സ്യൂൾ ചേർക്കുക',
  'task.archive': 'ആർക്കൈവ് ചെയ്യുക',
  'task.capsulesSection': 'ക്യാപ്സ്യൂളുകൾ',
  'task.noCapsules': 'ഇതുവരെ ക്യാപ്സ്യൂളുകളില്ല.',
  'task.openCapsules': 'തുറന്ന ക്യാപ്സ്യൂളുകൾ',
  'task.completedCapsules': 'പൂർത്തിയായ ക്യാപ്സ്യൂളുകൾ',
  'task.openCapsulesHintSubtask':
    'ഈ ടാസ്കിൽ നിന്നും അതിന്റെ ഉപ ക്യാപ്സ്യൂളുകളിൽ നിന്നുമുള്ള തുറന്ന ലൂപ്പ് ക്യാപ്സ്യൂളുകൾ. പൂർത്തിയാക്കാൻ തൊടുക.',
  'task.openCapsulesHintContainer':
    'ഈ കണ്ടെയ്നറിന്റെ ഉപ ക്യാപ്സ്യൂളുകളിൽ നിന്നുള്ള തുറന്ന ലൂപ്പ് ക്യാപ്സ്യൂളുകൾ. പൂർത്തിയാക്കാൻ തൊടുക.',
  'task.loopHistory': 'ലൂപ്പ് ചരിത്രം',
  'task.noLoops': 'ഈ ടാസ്കിൽ ഇതുവരെ ലൂപ്പുകൾ ഉൾപ്പെടുത്തിയിട്ടില്ല.',
  'task.editTask': 'ടാസ്ക് തിരുത്തുക',
  'task.newCapsule': 'പുതിയ ക്യാപ്സ്യൂൾ',
  'task.archiveTitle': 'ടാസ്ക് ആർക്കൈവ് ചെയ്യണോ?',
  'task.archiveMessage':
    'ടാസ്കും അതിന്റെ ക്യാപ്സ്യൂളുകളും ടാസ്ക് പൂളിൽ നിന്ന് മറയ്ക്കും. നിലവിലുള്ള ലൂപ്പുകൾ ചരിത്രത്തിൽ തുടരും.',
  'task.statusNotStarted': 'ആരംഭിച്ചിട്ടില്ല',
  'task.statusInProgress': 'പുരോഗതിയിൽ',
  'task.statusCompleted': 'പൂർത്തിയായി',
  'task.statusArchived': 'ആർക്കൈവ് ചെയ്തു',
  'task.backA11y': 'പിന്നോട്ട്',
  'task.editA11y': 'ടാസ്ക് തിരുത്തുക',
  'task.couldNotUpdate': 'ടാസ്ക് അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'task.couldNotSave': 'ടാസ്ക് സംരക്ഷിക്കാനായില്ല',
  'task.couldNotAddCapsule': 'ക്യാപ്സ്യൂൾ ചേർക്കാനായില്ല',
  'task.couldNotUpdateCapsule': 'ക്യാപ്സ്യൂൾ അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'task.couldNotArchive': 'ടാസ്ക് ആർക്കൈവ് ചെയ്യാനായില്ല',
  'task.archivedCapsules': 'ആർക്കൈവ് ചെയ്ത ക്യാപ്സ്യൂളുകൾ',
  'task.archivedCapsulesHint': 'ഒരു ലൂപ്പിൽ നിന്ന് നീക്കിയ ക്യാപ്സ്യൂളുകൾ സ്ഥിരമായി ഇല്ലാതാക്കുന്നതുവരെ ഇവിടെ നിലനിൽക്കും.',
  'task.deleteArchivedTitle': 'ആർക്കൈവ് ചെയ്ത ക്യാപ്സ്യൂൾ ഇല്ലാതാക്കണോ?',
  'task.deleteArchivedMessage': '“{text}” സ്ഥിരമായി ഇല്ലാതാക്കപ്പെടും. ഇത് പഴയപടിയാക്കാനാകില്ല.',
  'task.couldNotDeleteArchivedCapsule': 'ആർക്കൈവ് ചെയ്ത ക്യാപ്സ്യൂൾ ഇല്ലാതാക്കാനായില്ല',

  'taskForm.under': '{parent}-ന് കീഴിൽ',
  'taskForm.titlePlaceholder': 'ടാസ്ക് ശീർഷകം',
  'taskForm.descriptionPlaceholder': 'വിവരണം (ഓപ്ഷണൽ)',
  'taskPicker.title': 'ഒരു ടാസ്ക് ക്യാപ്സ്യൂൾ തിരഞ്ഞെടുക്കുക',
  'taskPicker.none':
    'ടാസ്ക് ക്യാപ്സ്യൂൾ ഇല്ല (ലൂപ്പ് ക്യാപ്സ്യൂളുകൾ സ്വതന്ത്രമായി തുടരും)',
  'taskPicker.closeA11y': 'ടാസ്ക് തിരഞ്ഞെടുക്കൽ അടയ്ക്കുക',
  'taskPicker.empty':
    'ഇതുവരെ ക്യാപ്സ്യൂളുകളില്ല. ആദ്യം ഒരു ടാസ്കിലേക്ക് ക്യാപ്സ്യൂൾ ചേർക്കുക.',

  'loopItem.currentFocusA11y': '{text}, നിലവിലെ ഫോക്കസ്',
  'loopItem.focusA11y': '{text}-ൽ ഫോക്കസ് ചെയ്യുക',
  'archivedCapsule.deleteA11y': '{text} സ്ഥിരമായി ഇല്ലാതാക്കുക',
  'loopItem.removeA11y': '{text} നീക്കം ചെയ്യുക',
  'loopItem.markDone': '{text} പൂർത്തിയായതായി അടയാളപ്പെടുത്തുക',
  'loopItem.markNotDone': '{text} പൂർത്തിയാകാത്തതായി അടയാളപ്പെടുത്തുക',
  'taskRow.completedA11y': '{title}, പൂർത്തിയായി',
  'taskRow.collapse': 'ക്യാപ്സ്യൂളുകൾ ചുരുക്കുക',
  'taskRow.expand': 'ക്യാപ്സ്യൂളുകൾ വിടർത്തുക',
  'taskRow.markComplete': '{title} പൂർത്തിയാക്കുക',
  'taskRow.inProgress': 'പുരോഗതിയിൽ',

  'loopStart.title': 'ഒരു ലൂപ്പ് ആരംഭിക്കുക',
  'loopStart.capsules': 'ക്യാപ്സ്യൂളുകൾ',
  'loopStart.capsulesHelper':
    'ഈ ലൂപ്പിനെ കുറച്ച് വ്യക്തമായ ക്യാപ്സ്യൂളുകളായി വിഭജിക്കുക.',
  'loopStart.addPlaceholder': 'ക്യാപ്സ്യൂൾ ചേർക്കുക…',
  'loopStart.addA11y': 'ക്യാപ്സ്യൂൾ ചേർക്കുക',
  'loopStart.carryInFrom': 'H{sequence}-ൽ നിന്ന് കൊണ്ടുവരിക',
  'loopStart.carryAllDone': 'മുമ്പത്തെ ലൂപ്പിലെ എല്ലാം പൂർത്തിയായി.',
  'loopStart.carryHint':
    'പൂർത്തിയാകാത്ത ഒരു ഇനം ഈ ലൂപ്പിലേക്ക് കൊണ്ടുവരാൻ തൊടുക.',
  'loopStart.taskCapsule': 'ടാസ്ക് ക്യാപ്സ്യൂൾ (ഓപ്ഷണൽ)',
  'loopStart.chooseTaskA11y':
    'ഈ ലൂപ്പിനായി ഒരു ടാസ്ക് ക്യാപ്സ്യൂൾ തിരഞ്ഞെടുക്കുക',
  'loopStart.noTaskCapsule':
    'ടാസ്ക് ക്യാപ്സ്യൂൾ ഇല്ല (സ്വതന്ത്ര ലൂപ്പ് ക്യാപ്സ്യൂളുകൾ)',
  'loopStart.taskCapsuleHint':
    'ലൂപ്പ് ക്യാപ്സ്യൂളുകൾ ഈ ടാസ്ക് ക്യാപ്സ്യൂളിന് കീഴിൽ ഗ്രൂപ്പ് ചെയ്യും.',
  'loopStart.noTaskCapsuleHint':
    'ടാസ്ക് ക്യാപ്സ്യൂൾ ഇല്ല — പുതിയ ലൂപ്പ് ക്യാപ്സ്യൂളുകൾ സ്വതന്ത്രമായി തുടരുകയും ടാസ്ക്കുകളിൽ കാണുകയും ചെയ്യും.',
  'loopStart.addSuggested': 'നിർദ്ദേശിച്ച കൈമാറ്റം ചേർക്കുക',
  'loopStart.previousRollForward': 'മുമ്പത്തെ കൈമാറ്റം ചേർക്കുക: {text}',
  'loopStart.looseCapsules': 'സ്വതന്ത്ര ക്യാപ്സ്യൂളുകൾ',
  'loopStart.looseHint':
    'ടാസ്ക് ക്യാപ്സ്യൂൾ ഇല്ലാത്ത ലൂപ്പുകളിൽ നിന്ന്. ഈ ലൂപ്പിലേക്ക് കൊണ്ടുവരാൻ തൊടുക.',
  'loopStart.target': 'ലക്ഷ്യം',
  'loopStart.custom': 'ഇഷ്ടാനുസൃതം',
  'loopStart.min': 'മിനി',
  'loopStart.willRun': 'ഈ ലൂപ്പ് ഇത്ര സമയം നീളും:',
  'loopStart.minutes': '{count} മിനിറ്റ്',
  'loopStart.start': 'ലൂപ്പ് ആരംഭിക്കുക',
  'loopStart.couldNotStart': 'ലൂപ്പ് ആരംഭിക്കാനായില്ല',
  'loopStart.needCapsule':
    'ഒരു ലൂപ്പ് ആരംഭിക്കാൻ കുറഞ്ഞത് ഒരു ക്യാപ്സ്യൂൾ ചേർക്കുക.',
  'loopStart.needCapsuleTitle': 'ആദ്യം ഒരു ക്യാപ്സ്യൂൾ ചേർക്കുക',
  'loopStart.needCapsuleBody':
    'ഒരു ലൂപ്പിന് കുറഞ്ഞത് ഒരു ക്യാപ്സ്യൂൾ വേണം. നിങ്ങൾ ചെയ്യാൻ പോകുന്നത് ചേർത്ത ശേഷം ലൂപ്പ് ആരംഭിക്കുക.',

  'loopActive.recovering': 'നിങ്ങളുടെ ലൂപ്പ് വീണ്ടെടുക്കുന്നു…',
  'loopActive.noLoopTitle': 'ലൂപ്പ് പ്രവർത്തിക്കുന്നില്ല',
  'loopActive.noLoopMessage':
    'ഫോക്കസ് ചെയ്യാൻ തയ്യാറാകുമ്പോൾ ഒരു ലൂപ്പ് ആരംഭിക്കുക.',
  'loopActive.start': 'ഒരു ലൂപ്പ് ആരംഭിക്കുക',
  'loopActive.statusTargetReached': 'ലക്ഷ്യത്തിലെത്തി',
  'loopActive.statusPaused': 'താൽക്കാലികമായി നിർത്തി',
  'loopActive.statusFocusing': 'ഫോക്കസ് ചെയ്യുന്നു',
  'loopActive.now': 'ഇപ്പോൾ',
  'loopActive.capsules': 'ക്യാപ്സ്യൂളുകൾ',
  'loopActive.hint':
    'മാറാൻ ടാപ്പ് ചെയ്യുക · പൂർത്തിയാക്കാൻ വലത്തേക്ക് സ്വൈപ്പ് ചെയ്യുക · ഇല്ലാതാക്കാൻ ഇടത്തേക്ക് സ്വൈപ്പ് ചെയ്യുക',
  'loopActive.archiveCapsuleA11y': '{text} ആർക്കൈവ് ചെയ്യുക',
  'loopActive.focus': 'ഫോക്കസ്',
  'loopActive.carryIn': 'കൊണ്ടുവന്നത്',
  'loopActive.delete': 'ലൂപ്പ് ഇല്ലാതാക്കുക',
  'loopActive.deleteTitle': 'H{sequence} ഇല്ലാതാക്കണോ?',
  'loopActive.deleteMessage':
    'ഇത് ഈ ലൂപ്പും {duration} രേഖപ്പെടുത്തിയ ഫോക്കസ് സമയവും സ്ഥിരമായി നീക്കം ചെയ്യും. ഇത് പഴയപടിയാക്കാനാകില്ല.',
  'loopActive.couldNotUpdateCapsule': 'ക്യാപ്സ്യൂൾ അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'loopActive.couldNotSetCurrent': 'നിലവിലെ ക്യാപ്സ്യൂൾ സെറ്റ് ചെയ്യാനായില്ല',
  'loopActive.couldNotStop': 'ലൂപ്പ് നിർത്താനായില്ല',
  'loopActive.updateFailed': 'ലൂപ്പ് അപ്ഡേറ്റ് പരാജയപ്പെട്ടു',
  'loopActive.couldNotDelete': 'ലൂപ്പ് ഇല്ലാതാക്കാനായില്ല',
  'loopActive.currentHint':
    'ഇതാണ് നിങ്ങളുടെ നിലവിലെ ക്യാപ്സ്യൂൾ. മാറ്റാൻ മറ്റൊരു ക്യാപ്സ്യൂളിൽ ടാപ്പ് ചെയ്യുക.',
  'loopActive.allDoneTitle': 'എല്ലാ ക്യാപ്സ്യൂളുകളും പൂർത്തിയായി',
  'loopActive.allDoneBody':
    'ഫോക്കസ് തുടരാൻ താഴെ പുതിയ ക്യാപ്സ്യൂൾ ചേർക്കുക, അല്ലെങ്കിൽ ലൂപ്പ് അടയ്ക്കുക.',
  'loopActive.lastCapsuleTitle': 'കുറഞ്ഞത് ഒരു ക്യാപ്സ്യൂൾ നിലനിർത്തുക',
  'loopActive.lastCapsuleBody':
    'ആദ്യം മറ്റൊരു ക്യാപ്സ്യൂൾ ചേർക്കുക, തുടർന്ന് ഇത് ഇല്ലാതാക്കാം.',

  'clock.target': 'ലക്ഷ്യം {time}',
  'clock.remaining': '{duration} ശേഷിക്കുന്നു',
  'clock.reached': 'ലക്ഷ്യത്തിലെത്തി',
  'clock.a11y':
    'ലൂപ്പ് പുരോഗതി. {target} ലക്ഷ്യത്തിലേക്ക് {elapsed} ഫോക്കസ് ചെയ്തു.',

  'loopControls.pause': 'താൽക്കാലികമായി നിർത്തുക',
  'loopControls.resume': 'തുടരുക',
  'loopControls.stop': 'നിർത്തുക',
  'loopControls.close': 'ലൂപ്പ് അടയ്ക്കുക',
  'loopControls.backToToday': 'ഇന്നത്തേക്ക് മടങ്ങുക',

  'timerProgress.reached': 'ലക്ഷ്യത്തിലെത്തി',
  'timerProgress.remaining': '{duration} ശേഷിക്കുന്നു',
  'timerDisplay.target': 'ലക്ഷ്യം {time}',
  'timerDisplay.elapsedA11y':
    '{hours} മണിക്കൂർ, {minutes} മിനിറ്റ്, {seconds} സെക്കൻഡ് കഴിഞ്ഞു',

  'loopComplete.loading': 'നിങ്ങളുടെ ജേണൽ തയ്യാറാക്കുന്നു…',
  'loopComplete.notFound': 'ലൂപ്പ് കണ്ടെത്തിയില്ല',
  'loopComplete.unavailable': 'ഈ ലൂപ്പ് ഇപ്പോൾ ലഭ്യമല്ല.',
  'loopComplete.eyebrow': 'ലൂപ്പ് അടയ്ക്കുന്നു',
  'loopComplete.alreadyComplete':
    'ഈ ലൂപ്പ് ഇതിനകം പൂർത്തിയായി. അതിന്റെ ജേണൽ താഴെ കാണിച്ചിരിക്കുന്നു.',
  'loopComplete.targetReachedNotice':
    'ലക്ഷ്യത്തിലെത്തി. ടൈമർ നിങ്ങളുടെ ലക്ഷ്യത്തിൽ നിർത്തി.',
  'loopComplete.capsules': 'ക്യാപ്സ്യൂളുകൾ',
  'loopComplete.focus': 'ഫോക്കസ്',
  'loopComplete.focusPlaceholder': 'ഈ ലൂപ്പ് എന്തിനായിരുന്നു?',
  'loopComplete.carryIn': 'കൊണ്ടുവന്നത്',
  'loopComplete.carryInPlaceholder': 'ലൂപ്പിലേക്ക് കൊണ്ടുവന്ന കാര്യങ്ങൾ',
  'loopComplete.done': 'പൂർത്തിയായി',
  'loopComplete.donePlaceholder': 'യഥാർത്ഥത്തിൽ എന്താണ് നേടിയത്?',
  'loopComplete.rollForward': 'കൈമാറ്റം',
  'loopComplete.rollForwardPlaceholder':
    'അടുത്ത ലൂപ്പ് എന്തിൽ തുടരണം?',
  'loopComplete.rollForwardCapsule': 'കൈമാറ്റ ക്യാപ്സ്യൂൾ (ഓപ്ഷണൽ)',
  'loopComplete.chooseFollowUpA11y': 'ഒരു തുടർ ക്യാപ്സ്യൂൾ തിരഞ്ഞെടുക്കുക',
  'loopComplete.noCapsuleLinked': 'ക്യാപ്സ്യൂൾ ബന്ധിപ്പിച്ചിട്ടില്ല',
  'loopComplete.note': 'കുറിപ്പ്',
  'loopComplete.notePlaceholder': 'ഓർക്കാൻ യോഗ്യമായ എന്തെങ്കിലും?',
  'loopComplete.linkFollowUp': 'തുടർ ക്യാപ്സ്യൂൾ ബന്ധിപ്പിക്കുക',
  'loopComplete.noFollowUp': 'തുടർ ക്യാപ്സ്യൂൾ ഇല്ല',
  'loopComplete.backToToday': 'ടൈമറിലേക്ക് മടങ്ങുക',
  'loopComplete.saveClose': 'സംരക്ഷിച്ച് ലൂപ്പ് അടയ്ക്കുക',
  'loopComplete.keepLooping': 'ലൂപ്പ് തുടരുക',
  'loopComplete.delete': 'ലൂപ്പ് ഇല്ലാതാക്കുക',
  'loopComplete.deleteTitle': 'H{sequence} ഇല്ലാതാക്കണോ?',
  'loopComplete.deleteMessage':
    'ഇത് ഈ ലൂപ്പും {duration} രേഖപ്പെടുത്തിയ ഫോക്കസ് സമയവും സ്ഥിരമായി നീക്കം ചെയ്യും. ഇത് പഴയപടിയാക്കാനാകില്ല.',
  'loopComplete.couldNotUpdateCapsule':
    'ക്യാപ്സ്യൂൾ അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'loopComplete.couldNotResume': 'ലൂപ്പ് തുടരാനായില്ല',
  'loopComplete.couldNotClose': 'ലൂപ്പ് അടയ്ക്കാനായില്ല',
  'loopComplete.couldNotDelete': 'ലൂപ്പ് ഇല്ലാതാക്കാനായില്ല',

  'loopDetail.notFound': 'ലൂപ്പ് കണ്ടെത്തിയില്ല',
  'loopDetail.unavailable': 'ഈ ലൂപ്പ് ലഭ്യമല്ല.',
  'loopDetail.back': '‹ പിന്നോട്ട്',
  'loopDetail.focused': 'ഫോക്കസ് ചെയ്തു',
  'loopDetail.target': 'ലക്ഷ്യം',
  'loopDetail.status': 'നില',
  'loopDetail.capsules': 'ക്യാപ്സ്യൂളുകൾ',
  'loopDetail.delete': 'ലൂപ്പ് ഇല്ലാതാക്കുക',
  'loopDetail.deleteTitle': 'H{sequence} ഇല്ലാതാക്കണോ?',
  'loopDetail.deleteMessage':
    'ഇത് ഈ ലൂപ്പും {duration} രേഖപ്പെടുത്തിയ ഫോക്കസ് സമയവും സ്ഥിരമായി നീക്കം ചെയ്യും. ഇത് പഴയപടിയാക്കാനാകില്ല.',
  'loopDetail.deleteActiveNote': ' സജീവ ലൂപ്പ് ഒഴിവാക്കും.',
  'loopDetail.couldNotDelete': 'ലൂപ്പ് ഇല്ലാതാക്കാനായില്ല',

  'day.eyebrow': 'ടാസ്ക് അവലോകനം',
  'day.chooseDate': 'ഒരു തീയതി തിരഞ്ഞെടുക്കുക',
  'day.previous': 'മുമ്പത്തെ ദിവസം',
  'day.next': 'അടുത്ത ദിവസം',
  'day.jumpToday': 'ഇന്നത്തേക്ക് പോകുക',
  'day.today': 'ഇന്ന്',
  'day.focused': '{duration} ഫോക്കസ് ചെയ്തു',
  'day.noCapsuleTitle': 'ഇതുവരെ ക്യാപ്സ്യൂൾ സമയമില്ല',
  'day.noPeriodCapsuleTitle': 'ഈ കാലയളവിൽ ക്യാപ്സ്യൂൾ സമയമില്ല',
  'day.noCapsuleMessage':
    'ഒരു ലൂപ്പിനിടയിൽ ക്യാപ്സ്യൂളുകളിൽ ഫോക്കസ് ചെയ്താൽ അവയുടെ സമയം ഇവിടെ കാണാം.',
  'day.noPeriodCapsuleMessage':
    'ഒരു ലൂപ്പിനിടയിൽ ക്യാപ്സ്യൂളുകളിൽ ഫോക്കസ് ചെയ്താൽ അവയുടെ സമയം ഇവിടെ കാണാം.',
  'day.capsules': 'ക്യാപ്സ്യൂളുകൾ',
  'day.tasks': 'ടാസ്ക്കുകൾ',
  'day.taskCapsulesCount': '{count} ടാസ്ക് ക്യാപ്സ്യൂൾ',
  'day.capsuleCount': '{count} ക്യാപ്സ്യൂൾ',
  'day.selected': 'തിരഞ്ഞെടുത്തത്',
  'day.highlighted': 'ഹൈലൈറ്റ് ചെയ്തത്',
  'day.selectedLabel': 'തിരഞ്ഞെടുത്തത്',
  'day.looseCapsule': 'സ്വതന്ത്ര ക്യാപ്സ്യൂൾ',
  'day.clearHighlightA11y': 'ക്യാപ്സ്യൂൾ ഹൈലൈറ്റ് മായ്ക്കുക',
  'day.clear': 'മായ്ക്കുക',
  'day.selectionHint':
    'അതിന്റെ സമയം ഹൈലൈറ്റ് ചെയ്യാൻ ഒരു ക്യാപ്സ്യൂളിലോ വെഡ്ജിലോ തൊടുക.',
  'day.capsuleA11y': '{text}, {duration}{selected}',
  'day.timeline': 'ടൈംലൈൻ',
  'day.clock': 'ക്ലോക്ക്',
  'day.scroll': 'ദിവസത്തിലൂടെ സ്ക്രോൾ ചെയ്യുക',
  'day.jumpNow': 'ഇപ്പോഴത്തേക്ക് പോകുക',
  'day.jumpFirst': 'ആദ്യ ക്യാപ്സ്യൂളിലേക്ക് പോകുക',
  'day.focusedLabel': 'ഫോക്കസ് ചെയ്തു',
  'day.capsuleFallback': 'ക്യാപ്സ്യൂൾ',
  'day.taskCapsuleFallback': 'ടാസ്ക് ക്യാപ്സ്യൂൾ',
  'day.looseCapsules': 'സ്വതന്ത്ര ക്യാപ്സ്യൂളുകൾ',
  'day.wedgeHint':
    '24 മണിക്കൂർ ദിവസത്തിലുടനീളം ഓരോ വെഡ്ജും ഒരു ക്യാപ്സ്യൂളാണ്.',
  'day.clockHint':
    '24 മണിക്കൂർ ക്ലോക്ക് · ഓരോ വെഡ്ജും ഒരു ക്യാപ്സ്യൂൾ. ഹൈലൈറ്റ് ചെയ്യാൻ ഒരു വെഡ്ജിൽ തൊടുക.',
  'day.clockHintSelected': '{text} ഹൈലൈറ്റ് ചെയ്യുന്നു · {duration}',
  'day.back': 'പിന്നോട്ട്',

  'settings.eyebrow': 'മുൻഗണനകൾ',
  'settings.title': 'ക്രമീകരണങ്ങൾ',
  'settings.language': 'ഭാഷ',
  'settings.languageDescription':
    'ആപ്പ് ഭാഷ തിരഞ്ഞെടുക്കുക. സിസ്റ്റം നിങ്ങളുടെ ഉപകരണ ഭാഷ പിന്തുടരും.',
  'settings.languageRestart':
    'വലത്തുനിന്ന് ഇടത്തോട്ടുള്ള ലേയൗട്ട് മാറ്റങ്ങൾ ആപ്പ് പുനരാരംഭിച്ചതിന് ശേഷം പ്രാബല്യത്തിൽ വരും.',
  'settings.defaultDuration': 'സ്ഥിരസ്ഥിത ലൂപ്പ് ദൈർഘ്യം',
  'settings.defaultDurationBody':
    'പുതിയ ലൂപ്പുകൾ ഈ ലക്ഷ്യത്തോടെ ആരംഭിക്കും. നിലവിലുള്ള ലൂപ്പുകൾ അവ സൃഷ്ടിച്ച ലക്ഷ്യം നിലനിർത്തും.',
  'settings.customMinutes': 'ഇഷ്ടാനുസൃത മിനിറ്റുകൾ',
  'settings.customMinutesValue': 'ഇഷ്ടാനുസൃതം ({minutes} മിനി)',
  'settings.applyCustom': 'ഇഷ്ടാനുസൃത ദൈർഘ്യം പ്രയോഗിക്കുക',
  'settings.todayAndMonth': 'ഉദ്ദേശ്യങ്ങൾ',
  'settings.todayAndMonthBody':
    'ഇന്നത്തെയും ഈ മാസത്തെയും ലക്ഷ്യങ്ങൾ. ഇഷ്ടാനുസൃത ലക്ഷ്യം സെറ്റ് ചെയ്യാത്തപ്പോൾ സ്ഥിരസ്ഥിതികൾ ബാധകമാകും.',
  'settings.todayTarget': 'ഇന്നത്തെ ലക്ഷ്യം',
  'settings.monthTarget': 'ഈ മാസത്തെ ലക്ഷ്യം',
  'settings.defaultIntentions': 'സ്ഥിരസ്ഥിത ലക്ഷ്യങ്ങൾ',
  'settings.defaultBadge': 'സ്ഥിരസ്ഥിതി',
  'settings.customBadge': 'ഇഷ്ടാനുസൃതം',
  'settings.defaultIntentionsBody':
    'ഒരു ദിവസത്തിനോ മാസത്തിനോ ഇഷ്ടാനുസൃത ലക്ഷ്യം ഇല്ലാത്തപ്പോൾ ഉപയോഗിക്കും.',
  'settings.dailyTarget': 'ദൈനംദിന ലക്ഷ്യം',
  'settings.monthlyTarget': 'പ്രതിമാസ ലക്ഷ്യം',
  'settings.theme': 'തീം',
  'settings.themeSystem': 'സിസ്റ്റം',
  'settings.themeLight': 'ലൈറ്റ്',
  'settings.themeDark': 'ഡാർക്ക്',
  'settings.notifications': 'ലൂപ്പ് അറിയിപ്പുകൾ',
  'settings.notificationsBody':
    'പ്രവർത്തിക്കുന്ന ഒരു ലൂപ്പ് ലക്ഷ്യത്തിലെത്തുന്നതിന് മുമ്പും എത്തുമ്പോഴും അറിയിക്കുക. താൽക്കാലികമായി നിർത്തിയ ലൂപ്പുകൾ അറിയിപ്പ് നൽകില്ല.',
  'settings.earlyWarning': 'മുൻകൂർ മുന്നറിയിപ്പ്',
  'settings.earlyWarningBody':
    'പ്രവർത്തിക്കുന്ന ഒരു ലൂപ്പ് ലക്ഷ്യത്തിലെത്തുന്നതിന് മുമ്പ് അറിയിക്കുക. ഓഫ് ചെയ്യുന്നത് മുൻകൂർ മുന്നറിയിപ്പ് മാത്രം പ്രവർത്തനരഹിതമാക്കും.',
  'settings.alarmTiming': 'അലാറം സമയക്രമം',
  'settings.alarmTimingBody':
    'ലൂപ്പ് അലേർട്ടുകൾ വൈകി വന്നാൽ Android ക്രമീകരണങ്ങളിൽ Hour Loop-ന് "അലാറങ്ങളും ഓർമ്മപ്പെടുത്തലുകളും" അനുവദിക്കുക.',
  'settings.openAlarmA11y':
    'Android അലാറം സമയക്രമ ക്രമീകരണങ്ങൾ തുറക്കുക',
  'settings.backup': 'ബാക്കപ്പും പുനഃസ്ഥാപിക്കലും',
  'settings.backupBody':
    'ഫയലുകൾ, Drive അല്ലെങ്കിൽ ഇമെയിലിൽ സൂക്ഷിക്കാവുന്ന വായിക്കാനാകുന്ന JSON ബാക്കപ്പ് എക്സ്പോർട്ട് ചെയ്യുക. ഒരു ബാക്കപ്പ് ഇമ്പോർട്ട് ചെയ്യുന്നത് ഈ ഉപകരണത്തിലെ നിലവിലുള്ള എല്ലാ ഡാറ്റയും മാറ്റും.',
  'settings.export': 'ഡാറ്റ എക്സ്പോർട്ട് ചെയ്യുക',
  'settings.saveBackupDialog': 'Hour Loop ബാക്കപ്പ് സംരക്ഷിക്കുക',
  'settings.import': 'ഡാറ്റ ഇമ്പോർട്ട് ചെയ്യുക',
  'settings.about': 'കുറിച്ച്',
  'settings.howItWorks': 'Hour Loop എങ്ങനെ പ്രവർത്തിക്കുന്നു',
  'settings.aboutBody':
    'എല്ലാ ഡാറ്റയും ഈ ഉപകരണത്തിലെ പ്രാദേശിക SQLite ഡാറ്റാബേസിൽ സൂക്ഷിക്കുന്നു. ബാക്കപ്പുകൾ സാധാരണ JSON ഫയലുകളാണ്, അതിനാൽ അക്കൗണ്ടോ ക്ലൗഡ് സേവനമോ ഇല്ലാതെ അവ എവിടേക്കും നീക്കാം.',
  'settings.license':
    'GNU Affero General Public License v3.0 അല്ലെങ്കിൽ അതിന് ശേഷമുള്ള പതിപ്പിന് കീഴിൽ ഓപ്പൺ സോഴ്സ്.',
  'settings.changeTodayIntention': 'ഇന്നത്തെ ഉദ്ദേശ്യം മാറ്റുക',
  'settings.changeMonthIntention': 'ഈ മാസത്തെ ഉദ്ദേശ്യം മാറ്റുക',
  'settings.changeDefaultDaily':
    'സ്ഥിരസ്ഥിത ദൈനംദിന ഉദ്ദേശ്യം മാറ്റുക',
  'settings.changeDefaultMonthly':
    'സ്ഥിരസ്ഥിത പ്രതിമാസ ഉദ്ദേശ്യം മാറ്റുക',
  'settings.couldNotSaveDuration': 'ദൈർഘ്യം സംരക്ഷിക്കാനായില്ല',
  'settings.couldNotSaveDefaultIntention':
    'സ്ഥിരസ്ഥിത ഉദ്ദേശ്യം സംരക്ഷിക്കാനായില്ല',
  'settings.couldNotSaveIntention': 'ഉദ്ദേശ്യം സംരക്ഷിക്കാനായില്ല',
  'settings.couldNotSaveTheme': 'തീം സംരക്ഷിക്കാനായില്ല',
  'settings.couldNotSaveLanguage': 'ഭാഷ സംരക്ഷിക്കാനായില്ല',
  'settings.notificationsBlocked': 'അറിയിപ്പുകൾ തടയപ്പെട്ടിരിക്കുന്നു',
  'settings.notificationsBlockedBody':
    'ഉപകരണ ക്രമീകരണങ്ങളിൽ Hour Loop-ന് അറിയിപ്പുകൾ പ്രവർത്തനക്ഷമമാക്കിയ ശേഷം വീണ്ടും ശ്രമിക്കുക.',
  'settings.couldNotUpdateNotifications':
    'അറിയിപ്പുകൾ അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'settings.couldNotUpdateWarning':
    'മുൻകൂർ മുന്നറിയിപ്പ് അപ്ഡേറ്റ് ചെയ്യാനായില്ല',
  'settings.exportFailed': 'എക്സ്പോർട്ട് പരാജയപ്പെട്ടു',
  'settings.importFailed': 'ഇമ്പോർട്ട് പരാജയപ്പെട്ടു',
  'settings.replaceTitle': 'എല്ലാ ഡാറ്റയും മാറ്റണോ?',
  'settings.replaceBody':
    'ഈ ബാക്കപ്പിൽ ഉള്ളത്: ടാസ്ക്കുകൾ {tasks}, ലൂപ്പുകൾ {loops}, ഇടവേളകൾ {intervals}, ചെക്ക്ലിസ്റ്റ് ഇനങ്ങൾ {items}, ഉദ്ദേശ്യങ്ങൾ {intentions}.\n\n{date}-ന് Hour Loop {version}-ൽ നിന്ന് എക്സ്പോർട്ട് ചെയ്തത്.\n\nഇത് ഈ ഉപകരണത്തിലെ നിലവിലുള്ള എല്ലാ ഡാറ്റയും മാറ്റും.',
  'settings.replaceBodyPaused':
    ' പ്രവർത്തിക്കുന്ന ലൂപ്പുകൾ എക്സ്പോർട്ട് സമയത്ത് താൽക്കാലികമായി നിർത്തിയ നിലയിൽ പുനഃസ്ഥാപിക്കും.',
  'settings.replaceData': 'ഡാറ്റ മാറ്റുക',
  'settings.restoredTitle': 'ബാക്കപ്പ് പുനഃസ്ഥാപിച്ചു',
  'settings.restoredBody':
    'ടാസ്ക്കുകൾ {tasks}, ലൂപ്പുകൾ {loops}, ഇടവേളകൾ {intervals}, ചെക്ക്ലിസ്റ്റ് ഇനങ്ങൾ {items}, ഉദ്ദേശ്യങ്ങൾ {intentions} പുനഃസ്ഥാപിച്ചു.',
  'settings.restoredPaused':
    '{count} പ്രവർത്തിക്കുന്ന ലൂപ്പ് എക്സ്പോർട്ട് സമയത്ത് താൽക്കാലികമായി നിർത്തി.',
  'settings.couldNotRestore': 'ബാക്കപ്പ് പുനഃസ്ഥാപിക്കാനായില്ല',
  'settings.defaultMonthlyIntention': 'സ്ഥിരസ്ഥിത പ്രതിമാസ ഉദ്ദേശ്യം',
  'settings.defaultDailyIntention': 'സ്ഥിരസ്ഥിത ദൈനംദിന ഉദ്ദേശ്യം',
  'settings.thisMonthIntention': 'ഈ മാസത്തെ ഉദ്ദേശ്യം',
  'settings.todayIntention': 'ഇന്നത്തെ ഉദ്ദേശ്യം',
  'settings.defaultHelper':
    'ചേർക്കാൻ ഒരു പ്രീസെറ്റിൽ തൊടുക. മായ്ക്കുക സ്ഥിരസ്ഥിത ലക്ഷ്യം നീക്കും.',
  'settings.currentHelper':
    'ചേർക്കാൻ ഒരു പ്രീസെറ്റിൽ തൊടുക. മായ്ക്കുക നിലവിലെ ലക്ഷ്യം നീക്കും.',

  'intentionBar.a11y': '{label} ഉദ്ദേശ്യം',
  'intentionBar.edit': 'തിരുത്തുക',
  'intentionBar.set': 'സെറ്റ് ചെയ്യുക',
  'intentionBar.reached': 'ഉദ്ദേശ്യത്തിലെത്തി',
  'intentionBar.toGo': '{duration} ശേഷിക്കുന്നു',
  'intentionBar.defaultPrefix': 'സ്ഥിരസ്ഥിത ലക്ഷ്യം · ',
  'intentionBar.empty': 'ഈ {period}-ന് ഒരു ലക്ഷ്യം സെറ്റ് ചെയ്യുക.',
  'intentionEdit.target': 'ലക്ഷ്യം',
  'intentionEdit.helper':
    'ലക്ഷ്യത്തിലേക്ക് ചേർക്കാൻ ഒരു പ്രീസെറ്റിൽ തൊടുക.',
  'intentionEdit.placeholder': 'കൃത്യമായ മിനിറ്റുകൾ നൽകുക',
  'intentionEdit.min': 'മിനി',
  'intentionEdit.addPreset': '{value} ചേർക്കുക',

  'daySummary.focused': 'ഫോക്കസ് ചെയ്തു',
  'daySummary.loop': 'ലൂപ്പ്',
  'daySummary.loops': 'ലൂപ്പുകൾ',
  'daySummary.ofIntention': 'ഉദ്ദേശ്യത്തിന്റെ',
  'daySummary.defaultPrefix': 'സ്ഥിരസ്ഥിത ലക്ഷ്യം · ',
  'daySummary.intended': '{target} ലക്ഷ്യത്തിൽ {actual}',
  'daySummary.noIntention':
    'ഈ ദിവസത്തിന് ദൈനംദിന ഉദ്ദേശ്യം സെറ്റ് ചെയ്തിട്ടില്ല.',

  'loopRow.hourLabel': 'മണിക്കൂർ {count}',
  'loopRow.untitled': 'ശീർഷകമില്ലാത്ത ലൂപ്പ്',
  'loopRow.paused': 'താൽക്കാലികമായി നിർത്തി',
  'loopRow.running': 'പ്രവർത്തിക്കുന്നു',
  'loopRow.statusActive': 'പുരോഗതിയിൽ',
  'loopRow.statusPaused': 'താൽക്കാലികമായി നിർത്തി',
  'loopRow.statusCompleted': 'പൂർത്തിയായി',
  'loopRow.openA11y': 'H{sequence} ലൂപ്പ് തുറക്കുക: {title}',

  'weekBars.a11y': '{day}, {duration} ഫോക്കസ് ചെയ്തു',
  'monthHeatmap.a11y': '{day}, {duration} ഫോക്കസ് ചെയ്തു',

  'dayPicker.title': 'തീയതിയിലേക്ക് പോകുക',
  'dayPicker.closeA11y': 'തീയതി തിരഞ്ഞെടുക്കൽ അടയ്ക്കുക',
  'dayPicker.previousMonth': 'മുമ്പത്തെ മാസം',
  'dayPicker.nextMonth': 'അടുത്ത മാസം',
  'dayPicker.jumpToday': 'ഇന്നത്തേക്ക് പോകുക',

  'timeline.title': 'സെഷൻ ലോഗ്',
  'timeline.started': 'ആരംഭിച്ചു',
  'timeline.paused': 'താൽക്കാലികമായി നിർത്തി',
  'timeline.resumed': 'തുടർന്നു',
  'timeline.stopped': 'നിർത്തി',
  'timeline.now': 'ഇപ്പോൾ',
  'timeline.focused': 'ഫോക്കസ് ചെയ്തു',
  'timeline.pausedDuration': 'താൽക്കാലികമായി നിർത്തി',
  'timeline.a11y': '{event}, {time}{duration}',

  'notifications.channelName': 'ലൂപ്പ് അലേർട്ടുകൾ',
  'notifications.channelDescription':
    'ഒരു ഫോക്കസ് ലൂപ്പ് ലക്ഷ്യത്തിലെത്തുന്നതിന് മുമ്പും എത്തുമ്പോഴും അലേർട്ടുകൾ.',
  'notifications.targetTitle': 'H{sequence} ലക്ഷ്യത്തിലെത്തി',
  'notifications.targetBody':
    'നിങ്ങൾ ലക്ഷ്യത്തിലെത്തി. തുടരുകയോ ലൂപ്പ് അടയ്ക്കുകയോ ചെയ്യുക.',
  'notifications.earlyTitle': 'H{sequence} ഉടൻ അവസാനിക്കും',
  'notifications.earlyBody':
    '{duration} മാത്രം ശേഷിക്കുന്നു. അവസാനിപ്പിക്കുകയോ തുടരുകയോ ചെയ്യുക.',
  'notifications.exactAlarmTitle':
    'ലക്ഷ്യ അലേർട്ടുകൾ സമയത്ത് നിലനിർത്തുക',
  'notifications.exactAlarmBody':
    'അലാറങ്ങളും ഓർമ്മപ്പെടുത്തലുകളും ഓഫ് ആയിരിക്കുമ്പോൾ Android ലക്ഷ്യ അറിയിപ്പുകൾ വൈകിപ്പിക്കാം. അലേർട്ട് കൃത്യസമയത്ത് എത്താൻ Hour Loop-ന് അത് അനുവദിക്കുക.',
  'notifications.notNow': 'ഇപ്പോൾ വേണ്ട',
  'notifications.openSettings': 'ക്രമീകരണങ്ങൾ തുറക്കുക',

  'errors.taskNeedsTitle': 'ഒരു ടാസ്കിന് ശീർഷകം ആവശ്യമാണ്.',
  'errors.loopAlreadyActive':
    'ഒരു ലൂപ്പ് ഇതിനകം സജീവമോ താൽക്കാലികമായി നിർത്തിയതോ ആണ്. മറ്റൊന്ന് ആരംഭിക്കുന്നതിന് മുമ്പ് അത് പൂർത്തിയാക്കുക.',
  'errors.loopTaskNotSubtask':
    'ലൂപ്പുകൾ ഒരു ടാസ്ക് ക്യാപ്സ്യൂളിൽ മാത്രമേ ആരംഭിക്കാനാകൂ.',
  'errors.loopNotFound': 'ഈ ലൂപ്പ് കണ്ടെത്തിയില്ല.',
  'errors.loopItemNotFound': 'ഈ ക്യാപ്സ്യൂൾ ലൂപ്പിൽ കണ്ടെത്തിയില്ല.',
  'errors.taskNotFound': 'ഈ ടാസ്ക് കണ്ടെത്തിയില്ല.',
  'errors.cannotPause': 'ഈ ലൂപ്പ് ഇപ്പോൾ താൽക്കാലികമായി നിർത്താനാകില്ല.',
  'errors.cannotResume': 'ഈ ലൂപ്പ് ഇപ്പോൾ തുടരാനാകില്ല.',
  'errors.loopNeedsCapsule': 'ഒരു ലൂപ്പിന് കുറഞ്ഞത് ഒരു ക്യാപ്സ്യൂൾ വേണം.',
  'errors.lastLoopCapsule':
    'ഒരു ലൂപ്പിന് കുറഞ്ഞത് ഒരു ക്യാപ്സ്യൂൾ വേണം. ഇത് ഇല്ലാതാക്കുന്നതിന് മുമ്പ് പുതിയത് ചേർക്കുക.',
  'errors.missingCurrentCapsule':
    'പൂർത്തിയാകാത്ത ക്യാപ്സ്യൂളുകൾ ഉള്ളപ്പോൾ ഒരു നിലവിലെ ക്യാപ്സ്യൂൾ തിരഞ്ഞെടുക്കുക.',
  'errors.loopAlreadyComplete': 'ഈ ലൂപ്പ് ഇതിനകം പൂർത്തിയായി.',
  'errors.completedCapsuleCurrent':
    'പൂർത്തിയായ ഒരു ക്യാപ്സ്യൂൾ നിലവിലെ ഫോക്കസ് ആകാനാകില്ല.',
  'errors.cacheUnavailable': 'ആപ്പ് കാഷെ ഡയറക്ടറി ലഭ്യമല്ല.',
  'errors.sharingUnavailable': 'ഈ ഉപകരണത്തിൽ പങ്കിടൽ ലഭ്യമല്ല.',
  'errors.noFileSelected': 'ഒരു ഫയലും തിരഞ്ഞെടുത്തിട്ടില്ല.',
  'errors.backupTooLarge':
    'ആ ബാക്കപ്പ് ഇമ്പോർട്ട് ചെയ്യാൻ വളരെ വലുതാണ്.',
  'errors.backupChecklistUnsupported':
    'ഈ ബാക്കപ്പിൽ ലൂപ്പ് ചെക്ക്ലിസ്റ്റ് ഇനങ്ങൾ അടങ്ങിയിരിക്കുന്നു, പക്ഷേ ഈ ആപ്പ് പതിപ്പിന് അവ പുനഃസ്ഥാപിക്കാനാകില്ല.',
  'errors.backupInconsistent':
    'ബാക്കപ്പിൽ പൊരുത്തമില്ലാത്ത ബന്ധങ്ങൾ അടങ്ങിയിരിക്കുന്നു.',
  'errors.invalidBackup': 'ഈ ഫയൽ സാധുവായ Hour Loop ബാക്കപ്പ് അല്ല.',
  'errors.taskMoveCycle':
    'ഒരു ടാസ്കിനെ അതിന്റെയോ അതിന്റെ ക്യാപ്സ്യൂളുകളിലൊന്നിന്റെയോ കീഴിലേക്ക് നീക്കാനാകില്ല.',
  'assistant.open': 'അസിസ്റ്റന്റ്',
  'assistant.title': 'Hour Loop-നോട് ചോദിക്കുക',
  'assistant.eyebrow': 'AI അസിസ്റ്റന്റ്',
  'assistant.back': 'തിരികെ',
  'assistant.clear': 'സംഭാഷണം മായ്ക്കുക',
  'assistant.clearTitle': 'സംഭാഷണം മായ്ക്കണോ?',
  'assistant.clearBody':
    'ഈ സെഷന്റെ ചാറ്റ് ഈ ഉപകരണത്തിൽ നിന്ന് നീക്കും. സേവ് ചെയ്ത ലൂപ്പുകളും ടാസ്ക്കുകളും മാറില്ല.',
  'assistant.clearConfirm': 'മായ്ക്കുക',
  'assistant.emptyTitle': 'എങ്ങനെ സഹായിക്കാം?',
  'assistant.emptyBody':
    'ഫോക്കസ് സമയം, ടാസ്ക്കുകൾ അല്ലെങ്കിൽ ക്യാപ്സ്യൂളുകൾ എന്നിവയെക്കുറിച്ച് ചോദിക്കുക. എഴുത്തും ടൈമർ മാറ്റങ്ങളും എപ്പോഴും നിങ്ങളുടെ സ്ഥിരീകരണം ആവശ്യപ്പെടുന്നു.',
  'assistant.scopeNote':
    'Hour Loop മാത്രം: പൊതുവിജ്ഞാനവും അപ്രസക്തമായ ചോദ്യങ്ങളും നിരസിക്കും.',
  'assistant.scopeRefusal':
    'Hour Loop പ്രവർത്തനം, ഫോക്കസ് സെഷനുകൾ, ടാസ്ക്കുകൾ, ഉൽപ്പാദനക്ഷമത എന്നിവയിൽ സഹായിക്കാം. അപ്രസക്തമായ ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകാനാകില്ല.',
  'assistant.scopeMixed':
    'Hour Loop-മായി ബന്ധപ്പെട്ട ഭാഗത്ത് സഹായിക്കാം, പക്ഷേ അപ്രസക്തമായ അഭ്യർത്ഥന ഏറ്റെടുക്കാനാകില്ല. Hour Loop ഡാറ്റയെയോ പ്രവർത്തനങ്ങളെയോ കുറിച്ച് മാത്രം ചോദിക്കുക.',
  'assistant.scopeClarification':
    'Hour Loop-ൽ മാത്രം സഹായിക്കാം. ഏത് ലൂപ്പ്, ടാസ്ക്, ക്യാപ്സ്യൂൾ അല്ലെങ്കിൽ ഫോക്കസ് സ്ഥിതിവിവരം എന്ന് വ്യക്തമാക്കുക.',
  'assistant.privacyNote':
    'സന്ദേശങ്ങളും തിരഞ്ഞെടുത്ത ആപ്പ് സന്ദർഭവും നിങ്ങൾ കോൺഫിഗർ ചെയ്ത ദാതാവിന് അയയ്ക്കുന്നു. അസിസ്റ്റന്റിന് ഡാറ്റാബേസ്, ഫയലുകൾ അല്ലെങ്കിൽ ഷെല്ലിലേക്ക് നേരിട്ടുള്ള പ്രവേശനമില്ല.',
  'assistant.suggestStats': 'ഇന്ന് ഞാൻ എത്ര ഫോക്കസ് ചെയ്തു?',
  'assistant.suggestActive': 'ഞാൻ എന്തിലാണ് പ്രവർത്തിക്കുന്നത്?',
  'assistant.suggestStart': '25 മിനിറ്റ് ലൂപ്പ് ആരംഭിക്കുക',
  'assistant.suggestTasks': 'എന്റെ ടാസ്ക്കുകൾ കാണിക്കുക',
  'assistant.placeholder': 'Hour Loop-നോട് ചോദിക്കുകയോ പറയുകയോ ചെയ്യുക…',
  'assistant.composerA11y': 'അസിസ്റ്റന്റിന് സന്ദേശം അയയ്ക്കുക',
  'assistant.send': 'സന്ദേശം അയയ്ക്കുക',
  'assistant.stopA11y': 'സൃഷ്ടി നിർത്തുക',
  'assistant.thinking': 'ചിന്തിക്കുന്നു…',
  'assistant.you': 'നിങ്ങൾ',
  'assistant.assistant': 'അസിസ്റ്റന്റ്',
  'assistant.retry': 'വീണ്ടും ശ്രമിക്കുക',
  'assistant.setupTitle': 'അസിസ്റ്റന്റ് സജ്ജീകരിക്കുക',
  'assistant.setupBody':
    'സംഭാഷണം തുടങ്ങാൻ ക്രമീകരണങ്ങളിൽ നിങ്ങളുടെ ദാതാവിന്റെ API കീയും മോഡലും ചേർക്കുക.',
  'assistant.openSettings': 'ക്രമീകരണങ്ങൾ തുറക്കുക',
  'assistant.errorHint':
    'വീണ്ടും ശ്രമിക്കാം അല്ലെങ്കിൽ Hour Loop സാധാരണയായി ഉപയോഗിക്കാം.',
  'assistant.errorGeneric': 'അസിസ്റ്റന്റിന് ആ അഭ്യർത്ഥന പൂർത്തിയാക്കാനായില്ല.',
  'assistant.errorNoKey': 'ആദ്യം ക്രമീകരണങ്ങളിൽ API കീ ചേർത്ത് സേവ് ചെയ്യുക.',
  'assistant.errorCredentials':
    'സുരക്ഷിത സ്റ്റോറേജിലുള്ള API കീ ആക്സസ് ചെയ്യാനായില്ല.',
  'assistant.errorUnavailable': 'അസിസ്റ്റന്റ് ക്രമീകരണങ്ങളിൽ ഓഫാണ്.',
  'assistant.errorConfig': 'അസിസ്റ്റന്റ് കോൺഫിഗറേഷൻ അസാധുവാണ്. ക്രമീകരണങ്ങൾ പരിശോധിക്കുക.',
  'assistant.errorAuth': 'ദാതാവ് API കീ നിരസിച്ചു. ക്രമീകരണങ്ങളിൽ പരിശോധിക്കുക.',
  'assistant.errorRateLimit':
    'ദാതാവ് അഭ്യർത്ഥനകൾ പരിമിതപ്പെടുത്തുന്നു. പിന്നീട് ശ്രമിക്കുക.',
  'assistant.errorServer':
    'ദാതാവിൽ സെർവർ പിശകുണ്ടായി. പിന്നീട് ശ്രമിക്കുക.',
  'assistant.errorTimeout': 'അഭ്യർത്ഥന സമയം കഴിഞ്ഞു. വീണ്ടും ശ്രമിക്കുക.',
  'assistant.errorNetwork':
    'ദാതാവിനെ ബന്ധപ്പെടാനായില്ല. കണക്ഷനും വിലാസവും പരിശോധിക്കുക.',
  'assistant.errorCancelled': 'സൃഷ്ടി നിർത്തി.',
  'assistant.errorMalformed': 'ദാതാവ് അസാധുവായ പ്രതികരണം നൽകി.',
  'assistant.errorUnsupported':
    'ഈ മോഡൽ അഭ്യർത്ഥിച്ച പ്രവർത്തനം പിന്തുണയ്ക്കുന്നില്ല. മറ്റൊരു മോഡൽ പരീക്ഷിക്കുക.',
  'assistant.errorRequest':
    'ദാതാവ് അഭ്യർത്ഥന നിരസിച്ചു. മോഡലും ക്രമീകരണങ്ങളും പരിശോധിക്കുക.',
  'assistant.errorEmpty': 'അസിസ്റ്റന്റ് ശൂന്യമായ പ്രതികരണം നൽകി.',
  'assistant.errorTooLong':
    'സന്ദേശം {max} പ്രതീകങ്ങൾക്കുള്ളിൽ നിർത്തുക.',
  'assistant.errorActionPending':
    'ആദ്യം കാത്തിരിക്കുന്ന പ്രവർത്തനം സ്ഥിരീകരിക്കുകയോ റദ്ദാക്കുകയോ ചെയ്യുക.',
  'assistant.errorToolLimit':
    'വളരെയധികം ഘട്ടങ്ങൾക്ക് ശേഷം അസിസ്റ്റന്റ് നിർത്തി. ലളിതമായ അഭ്യർത്ഥന ശ്രമിക്കുക.',
  'assistant.actionReady': 'താഴെയുള്ള പ്രവർത്തനം പരിശോധിക്കുക.',
  'assistant.actionRiskWrite': 'ആപ്പ് ഡാറ്റ മാറ്റുന്നു',
  'assistant.actionRiskTimer': 'യഥാർത്ഥ ടൈമർ ആരംഭിക്കുന്നു അല്ലെങ്കിൽ മാറ്റുന്നു',
  'assistant.actionConfirm': 'സ്ഥിരീകരിക്കുക',
  'assistant.actionCancel': 'റദ്ദാക്കുക',
  'assistant.actionWorking': 'പ്രയോഗിക്കുന്നു…',
  'assistant.actionExecuted': 'പൂർത്തിയായി',
  'assistant.actionFailed': 'പ്രവർത്തനം പരാജയപ്പെട്ടു',
  'assistant.actionExpired':
    'ഈ പ്രവർത്തനത്തിന്റെ കാലാവധി കഴിഞ്ഞു. പുതിയത് തയ്യാറാക്കാൻ വീണ്ടും ചോദിക്കുക.',
  'assistant.actionCancelled': 'പ്രവർത്തനം റദ്ദാക്കി.',
  'assistant.actionDismiss': 'അടയ്ക്കുക',
  'assistant.actionPendingTitle': 'പ്രവർത്തനം സ്ഥിരീകരിക്കുക',
  'assistant.actionOneAtATime': 'ഒരു സമയം ഒരു പ്രവർത്തനം മാത്രം സ്ഥിരീകരിക്കാം.',
  'assistant.actionAlreadyHandled': 'ഈ പ്രവർത്തനം ഇതിനകം കൈകാര്യം ചെയ്തു.',
  'assistant.actionCreateTask': '"{title}" ടാസ്ക് സൃഷ്ടിക്കുക.',
  'assistant.actionCreateSubtask':
    '"{parent}"-ന്റെ കീഴിൽ "{title}" ടാസ്ക് സൃഷ്ടിക്കുക.',
  'assistant.actionUpdateTask': '"{title}" ടാസ്ക് അപ്ഡേറ്റ് ചെയ്യുക.',
  'assistant.actionMoveTask':
    '"{title}" എന്നത് "{parent}"-ന്റെ കീഴിലേക്ക് നീക്കുക.',
  'assistant.actionMoveTaskRoot': '"{title}" എന്നത് റൂട്ടിലേക്ക് നീക്കുക.',
  'assistant.actionCreateCapsule':
    '"{text}" സ്വതന്ത്ര ക്യാപ്സ്യൂൾ സൃഷ്ടിക്കുക.',
  'assistant.actionAddCapsule':
    '"{text}" ക്യാപ്സ്യൂൾ H{sequence}-ലേക്ക് ചേർക്കുക.',
  'assistant.actionCompleteCapsule': '"{text}" ക്യാപ്സ്യൂൾ പൂർത്തിയാക്കുക.',
  'assistant.actionPauseLoop': 'H{sequence} താൽക്കാലികമായി നിർത്തുക.',
  'assistant.actionResumeLoop': 'H{sequence} തുടരുക.',
  'assistant.actionCompleteLoop':
    'H{sequence} പൂർത്തിയാക്കി ജേണൽ സേവ് ചെയ്യുക.',
  'assistant.actionStartLoop': '{duration} മിനിറ്റ് ലൂപ്പ് ആരംഭിക്കുക.',
  'assistant.actionStartLoopFocus':
    '"{focus}"-നായി {duration} മിനിറ്റ് ലൂപ്പ് ആരംഭിക്കുക.',
  'assistant.resultTaskCreated': 'ടാസ്ക് സൃഷ്ടിച്ചു.',
  'assistant.resultTaskUpdated': 'ടാസ്ക് അപ്ഡേറ്റ് ചെയ്തു.',
  'assistant.resultTaskMoved': 'ടാസ്ക് നീക്കി.',
  'assistant.resultCapsuleCreated': 'ക്യാപ്സ്യൂൾ സൃഷ്ടിച്ചു.',
  'assistant.resultCapsuleAdded': 'ക്യാപ്സ്യൂൾ ചേർത്തു.',
  'assistant.resultCapsuleCompleted': 'ക്യാപ്സ്യൂൾ പൂർത്തിയാക്കി.',
  'assistant.resultLoopStarted':
    'H{sequence} {duration} മിനിറ്റിനായി ആരംഭിച്ചു.',
  'assistant.resultLoopPaused': 'H{sequence} താൽക്കാലികമായി നിർത്തി.',
  'assistant.resultLoopResumed': 'H{sequence} തുടർന്നു.',
  'assistant.resultLoopCompleted': 'H{sequence} പൂർത്തിയാക്കി.',
  'assistant.detailDuration': 'ദൈർഘ്യം',
  'assistant.detailFocus': 'ഫോക്കസ്',
  'assistant.detailTask': 'ടാസ്ക്',
  'assistant.detailCapsules': 'ക്യാപ്സ്യൂളുകൾ',
  'assistant.detailTarget': 'ലക്ഷ്യം',
  'assistant.detailTitle': 'ശീർഷകം',
  'assistant.detailDescription': 'വിവരണം',
  'assistant.detailDone': 'പൂർത്തിയായത്',
  'assistant.detailRollForward': 'മുന്നോട്ട്',
  'assistant.detailNote': 'കുറിപ്പ്',
  'assistant.writesDisabled':
    'എഴുത്തും ടൈമർ പ്രവർത്തനങ്ങളും ക്രമീകരണങ്ങളിൽ ഓഫാണ്.',

  'settings.assistant': 'AI അസിസ്റ്റന്റ്',
  'settings.assistantBody':
    'നിങ്ങളുടെ ഡാറ്റയെക്കുറിച്ച് ചോദിക്കുകയും സ്വാഭാവിക ഭാഷയിൽ ലൂപ്പുകൾ കൈകാര്യം ചെയ്യുകയും ചെയ്യുക. അസിസ്റ്റന്റ് ഓപ്ഷണലാണ്, നിങ്ങളുടെ സ്വന്തം ദാതാവ് API കീ ഉപയോഗിക്കുന്നു.',
  'settings.assistantEnable': 'അസിസ്റ്റന്റ് പ്രവർത്തനക്ഷമമാക്കുക',
  'settings.assistantEnableBody':
    'ഓഫാക്കിയാൽ അസിസ്റ്റന്റ് അഭ്യർത്ഥനകൾ അയയ്ക്കാനാകില്ല.',
  'settings.assistantWrites': 'എഴുത്തും ടൈമർ പ്രവർത്തനങ്ങളും അനുവദിക്കുക',
  'settings.assistantWritesBody':
    'ഓരോ മാറ്റത്തിനും ഇപ്പോഴും വ്യക്തമായ സ്ഥിരീകരണം ആവശ്യമാണ്. നശീകരണ പ്രവർത്തനങ്ങൾ ഒരിക്കലും ലഭ്യമല്ല.',
  'settings.assistantProvider': 'ദാതാവ്',
  'settings.assistantProviderHint':
    '{provider} ഉപയോഗിക്കുന്നു. API കീ ഉപയോക്താവ് നൽകുന്നു; ദാതാവിന്റെ നിരക്കുകളും പരിധികളും ബാധകമായേക്കാം.',
  'settings.assistantConnection': 'കണക്ഷൻ',
  'settings.assistantApiKey': 'API കീ',
  'settings.assistantApiKeyPlaceholder': 'നിങ്ങളുടെ API കീ ഒട്ടിക്കുക',
  'settings.assistantApiKeySavedPlaceholder': 'കീ ഇതിനകം സേവ് ചെയ്തു',
  'settings.assistantApiKeySaved':
    'കീ ഉപകരണത്തിന്റെ സുരക്ഷിത സ്റ്റോറിൽ സേവ് ചെയ്യുന്നു. ബാക്കപ്പുകളിൽ ഒരിക്കലും ഉൾപ്പെടുത്തില്ല.',
  'settings.assistantApiKeyWeb':
    'വെബിൽ കീ മെമ്മറിയിൽ മാത്രം നിലനിൽക്കും, പേജ് അടയ്ക്കുമ്പോൾ മായും.',
  'settings.assistantApiKeyHelp':
    'കീ ആപ്പ് ഡാറ്റാബേസിന് പുറത്താണ്, തിരഞ്ഞെടുത്ത ദാതാവിന് മാത്രം അയയ്ക്കുന്നു.',
  'settings.assistantApiKeyWebHelp':
    'കീ മെമ്മറിയിൽ മാത്രം സൂക്ഷിക്കുന്നു, ബ്രൗസർ സ്റ്റോറേജിൽ എഴുതില്ല.',
  'settings.assistantGroqKeyHelp': 'സൗജന്യ Groq API കീ നേടുക',
  'settings.assistantModel': 'മോഡൽ',
  'settings.assistantModelPlaceholder': 'ദാതാവിന്റെ മോഡൽ ഐഡന്റിഫയർ',
  'settings.assistantModelChoose': 'മോഡൽ തിരഞ്ഞെടുക്കുക',
  'settings.modelPickerTitle': 'ഒരു മോഡൽ തിരഞ്ഞെടുക്കുക',
  'settings.modelPickerSearch': 'മോഡലുകൾ തിരയുക',
  'settings.modelPickerRefresh': 'മോഡൽ പട്ടിക പുതുക്കുക',
  'settings.modelPickerLoading': 'ലഭ്യമായ മോഡലുകൾ ലോഡ് ചെയ്യുന്നു…',
  'settings.modelPickerEmpty':
    'മോഡലുകളൊന്നും കണ്ടെത്തിയില്ല. താഴെ ഒരു മോഡൽ ഐഡന്റിഫയർ നൽകുക.',
  'settings.modelPickerCustom': 'ഇഷ്ടാനുസൃത മോഡൽ ഐഡന്റിഫയർ',
  'settings.modelPickerCustomPlaceholder': 'മോഡൽ ഐഡന്റിഫയർ നൽകുക',
  'settings.modelPickerUse': 'മോഡൽ ഉപയോഗിക്കുക',
  'settings.modelPickerNeedKey':
    'ദാതാവിൽ നിന്ന് മോഡലുകൾ ലോഡ് ചെയ്യാൻ API കീ നൽകുകയോ സേവ് ചെയ്യുകയോ ചെയ്യുക.',
  'settings.assistantBaseUrl': 'അടിസ്ഥാന URL',
  'settings.assistantBaseUrlPlaceholder': 'https://example.com/v1',
  'settings.assistantSave': 'അസിസ്റ്റന്റ് ക്രമീകരണങ്ങൾ സേവ് ചെയ്യുക',
  'settings.assistantSaved': 'അസിസ്റ്റന്റ് ക്രമീകരണങ്ങൾ സേവ് ചെയ്തു.',
  'settings.assistantTest': 'കണക്ഷൻ പരീക്ഷിക്കുക',
  'settings.assistantTesting': 'പരീക്ഷിക്കുന്നു…',
  'settings.assistantTestSuccess': 'കണക്ഷൻ വിജയിച്ചു.',
  'settings.assistantClearKey': 'സേവ് ചെയ്ത കീ മായ്ക്കുക',
  'settings.assistantClearKeyTitle': 'സേവ് ചെയ്ത API കീ നീക്കണോ?',
  'settings.assistantClearKeyBody':
    'വീണ്ടും ഒരു കീ സേവ് ചെയ്യുന്നതുവരെ അസിസ്റ്റന്റ് പ്രവർത്തിക്കില്ല.',
  'settings.assistantClearKeyDone': 'സേവ് ചെയ്ത API കീ നീക്കി.',
  'settings.assistantSaveFailed': 'അസിസ്റ്റന്റ് ക്രമീകരണങ്ങൾ സേവ് ചെയ്യാനായില്ല.',
  'settings.assistantModelRequired': 'ഒരു മോഡൽ ഐഡന്റിഫയർ നൽകുക.',
  'settings.assistantKeyRequired': 'ഒരു API കീ നൽകുക.',
  'settings.assistantPermissions': 'അനുമതികൾ',
  'settings.assistantPermissionsBody':
    'നിങ്ങളുടെ ഡാറ്റ വായന സ്വയമേവ നടക്കും. ടാസ്ക്കുകളും ക്യാപ്സ്യൂളുകളും സൃഷ്ടിക്കുന്നതോ അപ്ഡേറ്റ് ചെയ്യുന്നതോ, ലൂപ്പുകൾ ആരംഭിക്കുന്നതോ താൽക്കാലികമായി നിർത്തുന്നതോ തുടരുന്നതോ പൂർത്തിയാക്കുന്നതോ പ്രത്യേക സ്ഥിരീകരണം ആവശ്യപ്പെടുന്നു. ഇല്ലാതാക്കൽ, ഇംപോർട്ട്, പുനഃസ്ഥാപനം, റീസെറ്റ് എന്നിവ ലഭ്യമല്ല.',
  'settings.assistantConversation': 'സംഭാഷണ ചരിത്രം',
  'settings.assistantConversationBody':
    'ചാറ്റ് ചരിത്രം ഈ ആപ്പ് സെഷനിൽ മെമ്മറിയിൽ മാത്രം സൂക്ഷിക്കുന്നു. ബാക്കപ്പുകളിൽ ഒരിക്കലും ഉൾപ്പെടുത്തില്ല.',
  'settings.assistantConversationCleared': 'സംഭാഷണം മായ്ച്ചു.',
  'settings.assistantClearConversation': 'സംഭാഷണം മായ്ക്കുക',
  'settings.assistantPrivacy': 'സ്വകാര്യത',
  'settings.assistantPrivacyBody':
    'നിങ്ങളുടെ സന്ദേശങ്ങളും ഒരു അഭ്യർത്ഥനയ്ക്ക് ആവശ്യമായ ആപ്പ് ഡാറ്റയും മാത്രം നിങ്ങൾ കോൺഫിഗർ ചെയ്ത ദാതാവിന് അയയ്ക്കുന്നു. ദാതാവിന്റെ നിരക്കുകളും പരിധികളും ബാധകമായേക്കാം. Hour Loop സൗജന്യ ബിൽറ്റ്-ഇൻ AI സേവനം നൽകുന്നില്ല.',
  'settings.assistantGroq': 'Groq',
  'settings.assistantOpenAI': 'OpenAI',
  'settings.assistantAnthropic': 'Anthropic',
  'settings.assistantGemini': 'Google Gemini',
  'settings.assistantOpenRouter': 'OpenRouter',
  'settings.assistantDeepSeek': 'DeepSeek',
  'settings.assistantOpenCode': 'OpenCode',
  'settings.assistantCustom': 'ഇഷ്ടാനുസൃതം',
  'settings.assistantCustomHint':
    'HTTPS OpenAI-അനുയോജ്യമായ വിലാസം ഉപയോഗിക്കുക. ഒരു എൻഡ്പോയിന്റ് സ്വയം അനുയോജ്യമെന്ന് പറയുന്നത് മാത്രം അനുയോജ്യത ഉറപ്പാക്കുന്നില്ല.',
  'settings.assistantCompatibilityNote':
    'ഈ ദാതാവ് ബീറ്റ ആയിരിക്കാവുന്നതും കുറഞ്ഞ സവിശേഷതകൾ പിന്തുണയ്ക്കാവുന്നതുമായ OpenAI അനുയോജ്യതാ ലെയർ ഉപയോഗിക്കുന്നു. ടൂൾ കോൾ പരാജയപ്പെട്ടാൽ മറ്റൊരു ദാതാവോ മോഡലോ പരീക്ഷിക്കുക.',
  'settings.assistantOpenCodeHint':
    'OpenCode സൗജന്യ ചാറ്റ് മോഡലുകൾ OpenCode-നുള്ളിൽ മാത്രമേ പ്രവർത്തിക്കൂ. API ആക്സസിനായി പണമടച്ച മോഡലോ Go സബ്സ്ക്രിപ്ഷനോ ഉപയോഗിക്കുക.',

  'common.italian': 'Italiano',
  'common.french': 'Français',
  'common.spanish': 'Español',
  'common.portuguese': 'Português',
  'common.persian': 'فارسی',
  'common.german': 'Deutsch',
  'timer.taskOverview': 'ടാസ്ക് അവലോകനം',
  'settings.vibration': 'വൈബ്രേഷൻ',
  'settings.vibrationBody':
    'ഒരു ലൂപ്പ് അവസാനിക്കുമ്പോൾ ഫോൺ എങ്ങനെ വൈബ്രേറ്റ് ചെയ്യണമെന്ന് തിരഞ്ഞെടുക്കുക.',
  'settings.vibrationLong': 'നീണ്ട',
  'settings.vibrationShort': 'ചെറിയ',
  'settings.sound': 'അലേർട്ട് ശബ്ദം',
  'settings.soundBody':
    'ലൂപ്പ് അലേർട്ടുകൾക്കുള്ള ശബ്ദം തിരഞ്ഞെടുക്കുക. ടെസ്റ്റ് ബട്ടൺ ഉപയോഗിച്ച് ഇപ്പോൾ തന്നെ അത് പരിശോധിക്കാം.',
  'settings.soundDefault': 'സ്ഥിരസ്ഥിതി',
  'settings.soundChime': 'മണി',
  'settings.testAlert': 'അലേർട്ട് പരിശോധിക്കുക',
  'notifications.testTitle': 'Hour Loop ടെസ്റ്റ് അലേർട്ട്',
  'notifications.testBody':
    'ഇത് കാണാനും കേൾക്കാനും കഴിയുന്നുവെങ്കിൽ, ലൂപ്പ് അലേർട്ടുകൾ പ്രവർത്തിക്കുന്നു.',
  'assistant.privacyNoteOnDevice':
    'സന്ദേശങ്ങൾ ഈ ഉപകരണത്തിൽ തന്നെ തുടരും. മോഡലിന് ഡാറ്റാബേസ്, ഫയലുകൾ, അല്ലെങ്കിൽ ഷെല്ലിലേക്ക് നേരിട്ടുള്ള പ്രവേശനമില്ല.',
  'assistant.setupOnDeviceBody':
    'ഓഫ്‌ലൈൻ അസിസ്റ്റന്റ് ഉപയോഗിക്കാൻ ക്രമീകരണങ്ങളിൽ ഒരു ഓൺ-ഡിവൈസ് മോഡൽ ഡൗൺലോഡ് ചെയ്യുക.',
  'assistant.actionSwitchCapsule': 'ഫോക്കസ് “{text}” എന്നതിലേക്ക് മാറ്റുക.',
  'assistant.resultCapsuleCurrent': 'ക്യാപ്സ്യൂൾ ഫോക്കസ് അപ്‌ഡേറ്റ് ചെയ്തു.',
  'assistant.actionSetIntention':
    '{period} ഫോക്കസ് ലക്ഷ്യം {duration} ആയി സെറ്റ് ചെയ്യുക.',
  'assistant.actionClearIntention': '{period} ഫോക്കസ് ലക്ഷ്യം മായ്ക്കുക.',
  'assistant.resultIntentionUpdated': 'ഫോക്കസ് ലക്ഷ്യം അപ്‌ഡേറ്റ് ചെയ്തു.',
  'assistant.resultIntentionCleared': 'ഫോക്കസ് ലക്ഷ്യം മായ്ച്ചു.',
  'settings.assistantOnDevice': 'ഉപകരണത്തിൽ (ഓഫ്‌ലൈൻ)',
  'settings.assistantOnDeviceHint':
    'ഒരു മോഡൽ ഒരിക്കൽ ഡൗൺലോഡ് ചെയ്ത് പൂർണ്ണമായും ഓഫ്‌ലൈനായി പ്രവർത്തിപ്പിക്കുക. ഓൺ-ഡിവൈസ് ചാറ്റിന് API കീ ഉപയോഗിക്കുന്നില്ല.',
  'settings.assistantOnDeviceWeb': 'ഓൺ-ഡിവൈസ് മോഡലുകൾ Android ബിൽഡുകളിൽ ലഭ്യമാണ്.',
  'settings.edgeTierLight': '4 GB RAM · ലഘു',
  'settings.edgeTierBalanced': '6 GB RAM · സന്തുലിതം',
  'settings.edgeRam': '{ram} GB RAM',
  'settings.edgeContext': '{tokens} സന്ദർഭം',
  'settings.edgeDownload': 'ഡൗൺലോഡ്',
  'settings.edgeCancel': 'റദ്ദാക്കുക',
  'settings.edgeDelete': 'ഇല്ലാതാക്കുക',
  'settings.edgeDeleteTitle': '{model} ഇല്ലാതാക്കണോ?',
  'settings.edgeDeleteBody':
    'ഇത് {size} ഒഴിവാക്കും. പിന്നീട് മോഡൽ വീണ്ടും ഡൗൺലോഡ് ചെയ്യാം.',
  'settings.edgeUse': 'ഉപയോഗിക്കുക',
  'settings.edgeActive': 'സജീവം',
  'settings.edgeDownloading': '{percent}% ഡൗൺലോഡ് ചെയ്യുന്നു',
  'settings.edgeVerifying': 'പരിശോധിക്കുന്നു…',
  'settings.edgeDownloadFailed': 'മോഡൽ ഡൗൺലോഡ് ചെയ്യാനായില്ല.',
  'settings.edgeStorageBody':
    'മതിയായ ഇടമില്ല. കുറഞ്ഞത് {size} ഒഴിവാക്കി വീണ്ടും ശ്രമിക്കുക.',
  'settings.edgeChecksumFailed':
    'ഡൗൺലോഡ് സമഗ്രതാ പരിശോധനയിൽ പരാജയപ്പെട്ടു, നീക്കം ചെയ്തു.',
  'settings.edgeCellularTitle': 'മൊബൈൽ ഡാറ്റ ഉപയോഗിച്ച് ഡൗൺലോഡ് ചെയ്യണോ?',
  'settings.edgeCellularBody':
    'ഈ മോഡൽ {size} ആണ്. ആദ്യ ഡൗൺലോഡിന് Wi-Fi ശുപാർശ ചെയ്യുന്നു.',
  'settings.edgeActiveDeleted':
    'ഉപകരണത്തിലെ സജീവ മോഡൽ ഇല്ലാതാക്കി. മറ്റൊരു മോഡൽ തിരഞ്ഞെടുക്കുകയോ ഡൗൺലോഡ് ചെയ്യുകയോ ചെയ്യുക.',
  'settings.edgeNoteQwen08': 'വേഗതയേറിയ ഓപ്ഷൻ; 4 GB ഉപകരണങ്ങൾക്ക് ഏറ്റവും അനുയോജ്യം.',
  'settings.edgeNoteLfm': 'കുറഞ്ഞ RAM ഫോണുകളിൽ നിർദ്ദേശങ്ങൾ നന്നായി പിന്തുടരുന്നു.',
  'settings.edgeNoteQwen2':
    'നേറ്റീവ് ടൂൾ വിളി കൃത്യതയുടെയും വേഗതയുടെയും മികച്ച സന്തുലനം.',
  'settings.edgeNoteGemma':
    'ഏറ്റവും വലിയ ഓപ്ഷൻ. സ്ഥിരീകരിച്ച Q4_K_M ഫയൽ 3.11 GB ആണ്; യഥാർത്ഥ 1.4–1.6 GB ലക്ഷ്യത്തേക്കാൾ കൂടുതലാണ്; 8 GB RAM ശുപാർശ ചെയ്യുന്നു.',
}
