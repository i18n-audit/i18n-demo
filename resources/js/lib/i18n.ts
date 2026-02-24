export const supportedLocales = ['en', 'sr_Latn', 'de', 'ru'] as const;

export type Locale = (typeof supportedLocales)[number];

type MessageKey =
    | 'todo.title'
    | 'todo.subtitle'
    | 'todo.inputPlaceholder'
    | 'todo.add'
    | 'todo.empty'
    | 'todo.remove'
    | 'todo.done'
    | 'todo.pending'
    | 'todo.createdAt'
    | 'todo.clearCompleted'
    | 'todo.markAllDone'
    | 'todo.language'
    | 'todo.serverSection'
    | 'unused.futureBadge'
    | 'unused.experimentalHint';

const dictionary: Record<Locale, Partial<Record<MessageKey, string>>> = {
    en: {
        'todo.title': 'Simple Todo App',
        'todo.subtitle': 'Add, complete, and remove tasks locally.',
        'todo.inputPlaceholder': 'What needs to be done?',
        'todo.add': 'Add',
        'todo.empty': 'No tasks yet.',
        'todo.remove': 'Remove',
        'todo.done': 'Done',
        'todo.pending': 'Pending',
        'todo.createdAt': 'Created at',
        'todo.clearCompleted': 'Clear completed',
        'todo.markAllDone': 'Mark all done',
        'todo.language': 'Language',
        'todo.serverSection': 'Laravel-side translations',
        'unused.futureBadge': 'Coming soon',
        'unused.experimentalHint': 'Experimental mode',
    },
    sr_Latn: {
        'todo.title': 'Jednostavna todo aplikacija',
        'todo.subtitle': 'Dodaj, završi i obriši zadatke lokalno.',
        'todo.inputPlaceholder': 'Šta treba uraditi?',
        'todo.add': 'Dodaj',
        'todo.empty': 'Još nema zadataka.',
        'todo.remove': 'Obriši',
        'todo.done': 'Završeno',
        'todo.pending': 'Na čekanju',
        'todo.createdAt': 'Kreirano',
        'todo.clearCompleted': 'Obriši završene',
        'todo.markAllDone': 'Označi sve kao završeno',
        'todo.language': 'Jezik',
        'todo.serverSection': 'Prevod sa Laravel strane',
        'unused.futureBadge': 'Uskoro',
    },
    de: {
        'todo.title': 'Einfache Todo-App',
        'todo.subtitle': 'Aufgaben lokal hinzufügen, abschließen und löschen.',
        'todo.inputPlaceholder': 'Was muss erledigt werden?',
        'todo.add': 'Hinzufügen',
        'todo.empty': 'Noch keine Aufgaben.',
        'todo.remove': 'Entfernen',
        'todo.done': 'Erledigt',
        'todo.pending': 'Offen',
        'todo.createdAt': 'Erstellt am',
        'todo.markAllDone': 'Alle als erledigt markieren',
        'todo.language': 'Sprache',
        'todo.serverSection': 'Übersetzungen von Laravel',
        'unused.experimentalHint': 'Experimenteller Modus',
    },
    ru: {
        'todo.title': 'Простое todo-приложение',
        'todo.subtitle': 'Добавляйте, завершайте и удаляйте задачи локально.',
        'todo.inputPlaceholder': 'Что нужно сделать?',
        'todo.add': 'Добавить',
        'todo.empty': 'Пока нет задач.',
        'todo.remove': 'Удалить',
        'todo.done': 'Сделано',
        'todo.pending': 'В процессе',
        'todo.createdAt': 'Создано',
        'todo.clearCompleted': 'Удалить завершенные',
        'todo.language': 'Язык',
        'todo.serverSection': 'Переводы на стороне Laravel',
        'unused.futureBadge': 'Скоро',
    },
};

export function normalizeLocale(value: string): Locale {
    if (supportedLocales.includes(value as Locale)) {
        return value as Locale;
    }

    return 'en';
}

export function t(locale: string, key: MessageKey): string {
    const currentLocale = normalizeLocale(locale);

    return dictionary[currentLocale][key] ?? dictionary.en[key] ?? key;
}
