'use client';

import { useEffect, useState } from 'react';
import { homeMarkup } from '@/lib/home-markup';
import { createClient } from '@/lib/supabase/client';

type Offer = { title: string; title_ar: string | null; discount_label: string | null; is_active: boolean; starts_at: string | null; ends_at: string | null };
type Business = {
  id: string; name: string; name_ar: string | null; slug: string; category: string;
  description: string | null; description_ar: string | null; city: string | null;
  cover_image_url: string | null; is_open: boolean; average_rating: number | null;
  offers?: Offer[];
};

const categoryNames: Record<string, [string, string]> = {
  food: ['FOOD & DRINK', 'طعام وشراب'], shopping: ['SHOPPING', 'تسوّق'],
  wellness: ['WELLNESS', 'الصحة والعافية'], services: ['SERVICES', 'خدمات'],
  entertainment: ['ENTERTAINMENT', 'ترفيه'], travel: ['TRAVEL', 'سفر'],
  home: ['HOME & LIVING', 'المنزل والمعيشة'], education: ['EDUCATION', 'تعليم'],
  automotive: ['AUTOMOTIVE', 'السيارات'], other: ['LOCAL BUSINESS', 'نشاط تجاري'],
};
const htmlEscapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => htmlEscapes[char] || char);
const safeImage = (value: string | null) => value && /^https:\/\//i.test(value) ? value : null;

export default function HomeExperience() {
  const [places, setPlaces] = useState<Business[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'missing-config' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    const loadScript = (src: string) => new Promise<void>((resolve) => {
      const script = document.createElement('script');
      script.src = src; script.async = false; script.onload = () => resolve(); script.onerror = () => resolve();
      document.body.appendChild(script);
    });

    (async () => {
      await loadScript('/scripts/تفاعلات-الموقع.js');
      await loadScript('/scripts/تغيير-اللغة.js');
      const loading = document.getElementById('placesLoading');
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
        if (loading) loading.textContent = 'Supabase is not connected yet. Add the project URL and publishable key to .env.local.';
        setStatus('missing-config');
        return;
      }
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from('businesses')
          .select('id,name,name_ar,slug,category,description,description_ar,city,cover_image_url,is_open,average_rating,offers(title,title_ar,discount_label,is_active,starts_at,ends_at)')
          .eq('is_published', true)
          .eq('status', 'approved')
          .order('created_at', { ascending: false })
          .limit(12);
        if (error) throw error;
        if (cancelled) return;
        const rows = (data || []) as Business[];
        setPlaces(rows);
        renderBusinesses(rows);
        setStatus('ready');
      } catch (error) {
        console.error('DORO listings:', error);
        if (loading) loading.textContent = 'We could not load places right now. Please try again later.';
        setStatus('error');
      }
    })();
    return () => { cancelled = true; };
  }, []);

  function renderBusinesses(rows: Business[]) {
    const grid = document.getElementById('placesGrid');
    const loading = document.getElementById('placesLoading');
    const empty = document.getElementById('emptyState');
    if (!grid) return;
    loading?.remove();
    if (!rows.length) {
      grid.innerHTML = '';
      if (empty) { empty.hidden = false; empty.textContent = 'No published places yet. Check back soon.'; }
      const note = document.getElementById('placesNote'); if (note) note.textContent = 'Listings will appear here when businesses are approved.';
      return;
    }
    if (empty) empty.hidden = true;
    grid.innerHTML = rows.map((business, index) => {
      const category = categoryNames[business.category] || categoryNames.other;
      const now = Date.now();
      const offer = (business.offers || []).find((item) => item.is_active && (!item.starts_at || new Date(item.starts_at).getTime() <= now) && (!item.ends_at || new Date(item.ends_at).getTime() >= now));
      const image = safeImage(business.cover_image_url);
      const name = escapeHtml(business.name);
      const description = escapeHtml(business.description || 'Discover this local business on DORO.');
      const imageStyle = image ? ` style="background-image:linear-gradient(180deg,rgba(8,7,16,.05),rgba(8,7,16,.35)),url('${escapeHtml(image)}');background-size:cover;background-position:center"` : '';
      const artClass = ['art-coffee', 'art-sora', 'art-form'][index % 3];
      return `<article class="place-card" data-category="${escapeHtml(business.category)}" data-open="${business.is_open ? 'true' : 'false'}" data-offer="${offer ? 'true' : 'false'}" data-name="${name.toLowerCase()}">
        <a class="place-card-link" href="/place/${encodeURIComponent(business.slug)}" aria-label="View ${name}">
          <div class="place-art ${artClass}"${imageStyle}><span class="art-label" data-en="LOCAL DISCOVERY" data-ar="اكتشاف محلي">LOCAL DISCOVERY</span>${image ? '' : '<div class="form-shape shape-one"></div><div class="form-shape shape-two"></div><div class="form-shape shape-three"></div>'}</div>
          <div class="place-meta"><span class="place-category" data-en="${escapeHtml(category[0])}" data-ar="${escapeHtml(category[1])}">${category[0]}</span><span class="rating">${business.average_rating ? `★ ${Number(business.average_rating).toFixed(1)}` : ''}</span></div>
          <div class="place-title-row"><h3 data-en="${name}" data-ar="${escapeHtml(business.name_ar || business.name)}">${name}</h3><span class="distance">${escapeHtml(business.city || 'Nearby')}</span></div>
          <p class="place-description" data-en="${description}" data-ar="${escapeHtml(business.description_ar || business.description || 'اكتشف هذا النشاط المحلي على دورو.')}">${description}</p>
        </a>
        <div class="place-footer"><span class="${business.is_open ? 'open-status' : 'closed-status'}"><i></i><span data-en="${business.is_open ? 'Open now' : 'Closed'}" data-ar="${business.is_open ? 'مفتوح الآن' : 'مغلق'}">${business.is_open ? 'Open now' : 'Closed'}</span></span>${offer ? `<span class="offer-pill">${escapeHtml(offer.discount_label || 'OFFER')}</span>` : '<span class="subtle-note">DORO place</span>'}<a class="card-arrow" href="/place/${encodeURIComponent(business.slug)}" aria-label="View ${name}">↗</a></div>
      </article>`;
    }).join('');
    const note = document.getElementById('placesNote'); if (note) note.textContent = 'Published business listings · Updated from DORO.';
    (window as Window & { doroApplyLanguage?: (lang: string) => void }).doroApplyLanguage?.(document.documentElement.lang);
    window.dispatchEvent(new CustomEvent('doro:places-loaded'));
  }

  return <div className="doro-root" dangerouslySetInnerHTML={{ __html: homeMarkup }} data-status={status} data-count={places.length} />;
}
