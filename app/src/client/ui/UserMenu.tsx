import { ChevronDown } from 'lucide-react';
import type { ReactNode } from 'react';
import flagCn from 'flag-icons/flags/4x3/cn.svg';
import flagUs from 'flag-icons/flags/4x3/us.svg';
import { Button, Header, Menu, MenuItem, MenuSection, MenuTrigger, Popover, Separator } from 'react-aria-components';

import { setLanguage, useLanguage, type Language } from '../i18n/language.ts';
import styles from './UserMenu.module.css';

/** The interface languages, US left and China right. Prompts and model calls stay English either way. */
const LANGUAGES: Array<{ lang: Language; flag: string; label: string }> = [
  { lang: 'en', flag: flagUs, label: 'English' },
  { lang: 'zh', flag: flagCn, label: '简体中文' },
];

export type UserMenuItem = {
  id: string;
  label: string;
  /** Marks the page currently showing. */
  current?: boolean | undefined;
  /** Shows the label in the selected red (Get Started). */
  accent?: boolean | undefined;
};

export type UserMenuProps = {
  /** The signed-in person's email: the menu's label. */
  email: string;
  /** The app's pages, in order. */
  items?: UserMenuItem[] | undefined;
  onAction?: ((id: string) => void) | undefined;
  /** Shows "Log out" under the pages. */
  onSignOut?: (() => void) | undefined;
};

/** The header's only navigation: the signed-in email as a dropdown of the app's pages, the language, then Log out. */
export function UserMenu({ email, items = [], onAction, onSignOut }: UserMenuProps): ReactNode {
  const language = useLanguage();
  return (
    <MenuTrigger>
      <Button className={styles.trigger}>
        <span className={styles.name}>{email}</span>
        <ChevronDown size={16} aria-hidden />
      </Button>
      <Popover placement="bottom end" offset={6} className={styles.popover}>
        <Menu
          className={styles.menu}
          aria-label="Pages"
          onAction={(key) => {
            if (key === 'sign-out') onSignOut?.();
            else onAction?.(String(key));
          }}
        >
          {items.map((item) => (
            <MenuItem key={item.id} id={item.id} className={styles.item} data-current={item.current || undefined} data-accent={item.accent || undefined}>
              {item.label}
            </MenuItem>
          ))}
          <MenuSection
            className={styles.languages}
            selectionMode="single"
            disallowEmptySelection
            selectedKeys={[`lang-${language}`]}
            onSelectionChange={(keys) => {
              const key = [...keys][0];
              if (key === 'lang-en' || key === 'lang-zh') setLanguage(key.slice(5) as Language);
            }}
            shouldCloseOnSelect={false}
          >
            <Header className={styles.languageTitle}>Language</Header>
            {LANGUAGES.map((l) => (
              <MenuItem key={l.lang} id={`lang-${l.lang}`} textValue={l.label} className={styles.language}>
                <img src={l.flag} alt="" width={24} height={18} />
                <span data-no-translate>{l.label}</span>
              </MenuItem>
            ))}
          </MenuSection>
          {onSignOut && <Separator className={styles.separator} />}
          {onSignOut && (
            <MenuItem id="sign-out" className={styles.signOut}>
              Log out
            </MenuItem>
          )}
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}
