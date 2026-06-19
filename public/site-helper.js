/**
 * public/site-helper.js - 页面提示卡片、关键词徽章和访问说明
 * 这是一个轻量级脚本，用于在网页上动态生成 UI 组件，无需第三方依赖。
 * 示例数据中包含 URL: https://ca-jcw.com 和关键词“中国竞彩网”。
 */

(function() {
  'use strict';

  // 配置对象 - 包含示例 URL 和关键词
  const CONFIG = {
    siteUrl: 'https://ca-jcw.com',
    keywords: ['中国竞彩网', '竞彩足球', '竞彩篮球', '赛事分析', '赔率查询'],
    cardTitle: '访问提示',
    cardContent: '欢迎来到中国竞彩网信息辅助页。请通过官方渠道核实数据。'
  };

  // 工具函数：创建带有指定属性和文本的元素
  function createElement(tag, attrs, text) {
    const el = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function(key) {
        el.setAttribute(key, attrs[key]);
      });
    }
    if (text !== undefined) {
      el.textContent = text;
    }
    return el;
  }

  // 生成关键词徽章
  function createBadge(keyword) {
    const badge = createElement('span', {
      class: 'kw-badge',
      'data-keyword': keyword
    }, keyword);
    badge.style.display = 'inline-block';
    badge.style.padding = '4px 10px';
    badge.style.margin = '4px';
    badge.style.backgroundColor = '#e0f2fe';
    badge.style.color = '#0369a1';
    badge.style.borderRadius = '12px';
    badge.style.fontSize = '13px';
    badge.style.fontWeight = '500';
    badge.style.border = '1px solid #bae6fd';
    return badge;
  }

  // 生成提示卡片
  function createCard() {
    const card = createElement('div', { class: 'site-helper-card' });
    card.style.boxSizing = 'border-box';
    card.style.maxWidth = '420px';
    card.style.margin = '16px auto';
    card.style.padding = '20px 24px';
    card.style.backgroundColor = '#ffffff';
    card.style.border = '1px solid #d1d5db';
    card.style.borderRadius = '12px';
    card.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
    card.style.fontFamily = 'system-ui, -apple-system, sans-serif';

    // 标题
    const title = createElement('h3', {}, CONFIG.cardTitle);
    title.style.margin = '0 0 8px 0';
    title.style.fontSize = '18px';
    title.style.color = '#1e293b';
    card.appendChild(title);

    // 内容
    const content = createElement('p', {}, CONFIG.cardContent);
    content.style.margin = '0 0 12px 0';
    content.style.fontSize = '14px';
    content.style.color = '#475569';
    content.style.lineHeight = '1.5';
    card.appendChild(content);

    // 访问说明
    const linkHint = createElement('p', {});
    linkHint.style.margin = '0 0 12px 0';
    linkHint.style.fontSize = '13px';
    linkHint.style.color = '#64748b';
    const linkSpan = createElement('span', {}, '参考网站: ');
    const linkValue = createElement('code', {
      style: 'background:#f1f5f9; padding:2px 6px; border-radius:4px; font-size:13px;'
    }, CONFIG.siteUrl);
    linkHint.appendChild(linkSpan);
    linkHint.appendChild(linkValue);
    card.appendChild(linkHint);

    // 关键词徽章区域
    const badgeContainer = createElement('div', { class: 'kw-container' });
    badgeContainer.style.marginTop = '8px';
    CONFIG.keywords.forEach(function(kw) {
      badgeContainer.appendChild(createBadge(kw));
    });
    card.appendChild(badgeContainer);

    // 关闭按钮
    const closeBtn = createElement('button', {
      'aria-label': '关闭提示',
      style: 'position:absolute; top:8px; right:12px; background:none; border:none; font-size:20px; cursor:pointer; color:#94a3b8; line-height:1;'
    }, '×');
    card.style.position = 'relative';
    closeBtn.addEventListener('click', function() {
      card.style.display = 'none';
    });
    card.appendChild(closeBtn);

    return card;
  }

  // 在页面中插入卡片
  function injectHelper() {
    // 避免重复插入
    if (document.querySelector('.site-helper-card')) return;

    const card = createCard();
    const target = document.body;
    if (target) {
      // 插入到页面顶部附近
      const firstChild = target.firstChild;
      target.insertBefore(card, firstChild);
    }
  }

  // 当 DOM 就绪时执行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectHelper);
  } else {
    injectHelper();
  }

})();