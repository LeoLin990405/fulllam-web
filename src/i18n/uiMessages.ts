import type { Locale } from '../types/siteData';
import { zhCN } from './messages/zhCN';
import { en } from './messages/en';
import { ja } from './messages/ja';
import type { UiMessages } from './types';

export type { UiMessages };

export const LOCALE_OPTIONS: {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  regionTag: string;
}[] = [
  { code: 'zh-CN', shortLabel: '中文', nativeLabel: '简体中文', regionTag: 'CN' },
  { code: 'en', shortLabel: 'EN', nativeLabel: 'English', regionTag: 'US / Global' },
  { code: 'ja', shortLabel: '日本語', nativeLabel: '日本語', regionTag: 'JP' },
];

export const UI_MESSAGES: Record<Locale, UiMessages> = {
  'zh-CN': zhCN,
  en,
  ja,
};
