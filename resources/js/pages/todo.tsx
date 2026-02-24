import { Head, router, usePage } from '@inertiajs/react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';

type TodoItem = {
    id: number;
    text: string;
    done: boolean;
    createdAt: string;
};

type TodoPageProps = {
    locale: string;
    locales: string[];
    serverMessages: {
        title: string;
        jsonLine: string;
        authFailed: string;
        passwordReset: string;
        unusedProbe: string;
    };
};

function toIntlLocale(locale: string): string {
    return locale.replace('_', '-');
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Todo',
        href: '/todo',
    },
];

export default function Todo() {
    const { locale, locales, serverMessages } = usePage<TodoPageProps>().props;
    const { t, i18n } = useTranslation();
    const [todoText, setTodoText] = useState('');
    const [todos, setTodos] = useState<TodoItem[]>([]);

    useEffect(() => {
        void i18n.changeLanguage(locale);
    }, [i18n, locale]);

    const dateFormatter = useMemo(
        () =>
            new Intl.DateTimeFormat(toIntlLocale(locale), {
                dateStyle: 'medium',
                timeStyle: 'short',
            }),
        [locale],
    );

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const value = todoText.trim();

        if (!value) {
            return;
        }

        setTodos((currentTodos) => [
            ...currentTodos,
            {
                id: Date.now(),
                text: value,
                done: false,
                createdAt: new Date().toISOString(),
            },
        ]);

        setTodoText('');
    };

    const toggleTodo = (id: number) => {
        setTodos((currentTodos) =>
            currentTodos.map((todo) =>
                todo.id === id ? { ...todo, done: !todo.done } : todo,
            ),
        );
    };

    const removeTodo = (id: number) => {
        setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
    };

    const clearCompleted = () => {
        setTodos((currentTodos) => currentTodos.filter((todo) => !todo.done));
    };

    const markAllDone = () => {
        setTodos((currentTodos) =>
            currentTodos.map((todo) => ({ ...todo, done: true })),
        );
    };

    const handleLanguageChange = (nextLocale: string) => {
        router.get(
            window.location.pathname,
            { lang: nextLocale },
            { preserveScroll: true, preserveState: true, replace: true },
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={t('Simple Todo App')} />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <Card>
                    <CardHeader className="gap-2">
                        <CardTitle>{t('Simple Todo App')}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                            {t('Add, complete, and remove tasks locally.')}
                        </p>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                            <label className="text-sm" htmlFor="language">
                                {t('Language')}
                            </label>
                            <select
                                id="language"
                                className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                value={locale}
                                onChange={(event) =>
                                    handleLanguageChange(event.target.value)
                                }
                            >
                                {locales.map((item) => (
                                    <option key={item} value={item}>
                                        {item}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <form className="flex gap-2" onSubmit={onSubmit}>
                            <Input
                                value={todoText}
                                placeholder={t('What needs to be done?')}
                                onChange={(event) => setTodoText(event.target.value)}
                            />
                            <Button type="submit">{t('Add')}</Button>
                        </form>

                        <div className="flex flex-wrap gap-2">
                            <Button type="button" variant="outline" onClick={markAllDone}>
                                {t('Mark all done')}
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={clearCompleted}
                            >
                                {t('Clear completed')}
                            </Button>
                        </div>

                        {todos.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                {t('No tasks yet.')}
                            </p>
                        ) : (
                            <ul className="space-y-2">
                                {todos.map((todo) => (
                                    <li
                                        key={todo.id}
                                        className="flex items-center justify-between gap-3 rounded-md border p-3"
                                    >
                                        <label className="flex items-center gap-3">
                                            <input
                                                type="checkbox"
                                                checked={todo.done}
                                                onChange={() => toggleTodo(todo.id)}
                                            />
                                            <span
                                                className={
                                                    todo.done
                                                        ? 'line-through text-muted-foreground'
                                                        : ''
                                                }
                                            >
                                                {todo.text}
                                            </span>
                                        </label>

                                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                            <span>
                                                {todo.done
                                                    ? t('Done')
                                                    : t('Pending')}
                                            </span>
                                            <span>
                                                {t('Created at')}:&nbsp;
                                                {dateFormatter.format(
                                                    new Date(todo.createdAt),
                                                )}
                                            </span>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => removeTodo(todo.id)}
                                            >
                                                {t('Remove')}
                                            </Button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{t('Laravel-side translations')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1 text-sm">
                        <p className="font-medium">{serverMessages.title}</p>
                        <p>{serverMessages.jsonLine}</p>
                        <p>{serverMessages.authFailed}</p>
                        <p>{serverMessages.passwordReset}</p>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
