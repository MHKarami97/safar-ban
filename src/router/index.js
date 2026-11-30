import { createRouter, createWebHistory } from 'vue-router'

var HomeView = () => import('../views/HomeView.vue')
var RegionsHomeView = () => import('../views/RegionsHomeView.vue')
var RegionManageView = () => import('../views/RegionManageView.vue')
var RegionDetailView = () => import('../views/RegionDetailView.vue')
var TripListView = () => import('../views/TripListView.vue')
var TripGuideView = () => import('../views/TripGuideView.vue')
var TripCreateView = () => import('../views/TripCreateView.vue')
var TripDestinationsView = () => import('../views/TripDestinationsView.vue')
var TripDetailView = () => import('../views/TripDetailView.vue')
var ReportsView = () => import('../views/ReportsView.vue')
var SettingsView = () => import('../views/SettingsView.vue')

var SITE_ORIGIN = 'https://safar.mhkarami97.ir'
var DEFAULT_TITLE = 'سفربان | ثبت لوکیشن‌های سفر و برنامه‌ریزی سفر با تقویم شمسی'
var DEFAULT_DESC = 'سفربان؛ ثبت لوکیشن‌های سفر در ۳۲ استان و کشورهای جهان، برنامه‌ریزی سفر با تقویم شمسی، پیش‌بینی آب‌وهوا، مدیریت مقاصد و هزینه‌ها به‌صورت آفلاین.'

var routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: DEFAULT_TITLE, description: DEFAULT_DESC } },
  { path: '/regions', name: 'regions-home', component: RegionsHomeView, meta: { title: 'لوکیشن‌های سفر | سفربان', description: 'مرور و ثبت لوکیشن‌های سفر در ۳۲ استان ایران و کشورهای جهان، شهر به شهر.' } },
  { path: '/regions/manage', name: 'region-manage', component: RegionManageView, meta: { title: 'مدیریت استان‌ها و کشورها | سفربان', description: 'فعال‌سازی یا مدیریت نمایش استان‌ها و کشورهای جهان در سفربان.' } },
  { path: '/regions/:id', name: 'region-detail', component: RegionDetailView, props: true, meta: { title: 'جزئیات منطقه و لوکیشن‌ها | سفربان', description: 'مشاهده شهرها، لوکیشن‌های دیدنی و تاریخچه بازدیدهای ثبت‌شده در این منطقه.' } },
  { path: '/trips', name: 'trip-list', component: TripListView, meta: { title: 'فهرست سفرها | سفربان', description: 'مدیریت سفرهای در حال برنامه‌ریزی، پیش رو، در حال انجام و پایان‌یافته با تاریخ شمسی.' } },
  { path: '/trips/guide', name: 'trip-guide', component: TripGuideView, meta: { title: 'راهنمای چیدن برنامه سفر | سفربان', description: 'راهنمای گام‌به‌گام برنامه‌ریزی سفر، چیدن مقاصد روزانه و مدیریت اقامتگاه در سفربان.' } },
  { path: '/trips/create', name: 'trip-create', component: TripCreateView, meta: { title: 'ساخت برنامه سفر جدید | سفربان', description: 'ایجاد برنامه سفر جدید با تقویم شمسی، هم‌سفرها، مدارک و تجهیزات لازم.' } },
  { path: '/trips/:id/destinations', name: 'trip-destinations', component: TripDestinationsView, props: true, meta: { title: 'چینش مقاصد روزانه سفر | سفربان', description: 'زمان‌بندی مقاصد روزانه، کنترل تداخل زمانی و ثبت اقامتگاه‌های سفر.' } },
  { path: '/trips/:id', name: 'trip-detail', component: TripDetailView, props: true, meta: { title: 'جزئیات برنامه سفر | سفربان', description: 'مشاهده برنامه سفر، پیش‌بینی آب‌وهوا، رویدادهای روزانه و خروجی چاپی.' } },
  { path: '/reports', name: 'reports', component: ReportsView, meta: { title: 'گزارشات و آمار سفرها | سفربان', description: 'تحلیل آماری سفرها، هزینه‌ها، استان‌های دیده‌شده و الگوهای فصلی سفر.' } },
  { path: '/settings', name: 'settings', component: SettingsView, meta: { title: 'تنظیمات و پشتیبان‌گیری | سفربان', description: 'پشتیبان‌گیری JSON، همگام‌سازی ابری و تنظیمات اپلیکیشن سفربان.', robots: 'noindex, follow' } }
]

function setMetaAttr(selector, attr, value) {
  var el = document.querySelector(selector)
  if (el && value) el.setAttribute(attr, value)
}

var router = createRouter({
  history: createWebHistory(),
  routes
})

router.afterEach((to) => {
  if (typeof document === 'undefined') return
  var title = to.meta?.title || DEFAULT_TITLE
  var desc = to.meta?.description || DEFAULT_DESC
  var canonicalUrl = `${SITE_ORIGIN}${to.path === '/' ? '/' : to.path}`
  document.title = title
  setMetaAttr('meta[name="description"]', 'content', desc)
  setMetaAttr('meta[name="robots"]', 'content', to.meta?.robots || 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
  setMetaAttr('link[rel="canonical"]', 'href', canonicalUrl)
  setMetaAttr('meta[property="og:title"]', 'content', title)
  setMetaAttr('meta[property="og:description"]', 'content', desc)
  setMetaAttr('meta[property="og:url"]', 'content', canonicalUrl)
  setMetaAttr('meta[name="twitter:title"]', 'content', title)
  setMetaAttr('meta[name="twitter:description"]', 'content', desc)
})

export default router
