import app from 'flarum/admin/app';
import Admin from 'flarum/common/extenders/Admin';

const t = (key) => app.translator.trans(`ernestdefoe-waymark.admin.${key}`);

export default [
  new Admin()
    .setting(() => ({
      setting: 'ernestdefoe-waymark.position',
      type: 'select',
      label: t('position_label'),
      help: t('position_help'),
      options: { below: t('position_below'), above: t('position_above') },
      default: 'below',
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.style',
      type: 'select',
      label: t('style_label'),
      help: t('style_help'),
      options: { plain: t('style_plain'), tabs: t('style_tabs') },
      default: 'plain',
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.home_label',
      type: 'select',
      label: t('home_label'),
      help: t('home_help'),
      options: { home: t('home_home'), title: t('home_title') },
      default: 'home',
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.home_text',
      type: 'text',
      label: t('home_text_label'),
      help: t('home_text_help'),
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.home_target',
      type: 'select',
      label: t('home_target_label'),
      help: t('home_target_help'),
      options: { home: t('home_target_home'), all: t('home_target_all'), tags: t('home_target_tags') },
      default: 'home',
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.tags_text',
      type: 'text',
      label: t('tags_text_label'),
      help: t('tags_text_help'),
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.tags_crumb',
      type: 'select',
      label: t('tags_crumb_label'),
      help: t('tags_crumb_help'),
      options: { never: t('tags_crumb_never'), tags: t('tags_crumb_tags'), always: t('tags_crumb_always') },
      default: 'tags',
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.users_crumb',
      type: 'select',
      label: t('users_crumb_label'),
      help: t('users_crumb_help'),
      options: { short: t('users_crumb_short'), full: t('users_crumb_full') },
      default: 'short',
    }))
    .setting(() => ({
      setting: 'ernestdefoe-waymark.mobile',
      type: 'select',
      label: t('mobile_label'),
      help: t('mobile_help'),
      options: { collapse: t('mobile_collapse'), hide: t('mobile_hide') },
      default: 'collapse',
    }))
    .customSetting(() => <h3 className="WaymarkAdmin-heading">{t('pages_heading')}</h3>)
    .setting(() => ({ setting: 'ernestdefoe-waymark.show_discussions', type: 'boolean', label: t('show_discussions') }))
    .setting(() => ({ setting: 'ernestdefoe-waymark.show_tags', type: 'boolean', label: t('show_tags') }))
    .setting(() => ({ setting: 'ernestdefoe-waymark.show_users', type: 'boolean', label: t('show_users') }))
    .setting(() => ({ setting: 'ernestdefoe-waymark.show_messages', type: 'boolean', label: t('show_messages') }))
    .setting(() => ({ setting: 'ernestdefoe-waymark.show_other', type: 'boolean', label: t('show_other'), help: t('show_other_help') })),
];
