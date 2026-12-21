export type BlogArticle = {
  slug: string
  title: string
  category: string
  excerpt: string
  publishedAt: string
  readTime: string
  paragraphs: string[]
}

// Shto artikujt e rinj këtu. Çdo ndryshim në GitHub publikohet nga Netlify
// kur publikimet automatike të projektit janë aktive.
export const blogArticles: BlogArticle[] = [
  {
    slug: 'kontabiliteti-per-biznesin',
    title: 'Pse kontabiliteti i rregullt i jep biznesit më shumë qartësi',
    category: 'Kontabilitet',
    excerpt: 'Regjistrimet e sakta ju ndihmojnë të kuptoni gjendjen financiare dhe të planifikoni hapat e ardhshëm.',
    publishedAt: '2026-11-22',
    readTime: '4 min lexim',
    paragraphs: [
      'Kontabiliteti nuk është vetëm një detyrim periodik. Ai krijon një pamje të besueshme të të ardhurave, shpenzimeve dhe detyrimeve të biznesit. Kur dokumentet regjistrohen rregullisht, vendimet mbështeten në të dhëna dhe jo në hamendësime.',
      'Mbani faturat dhe dokumentet shoqëruese të organizuara, ndani shpenzimet e biznesit nga ato personale dhe caktoni një ritëm të qëndrueshëm për kontrollin e tyre. Këto zakone e bëjnë më të lehtë përgatitjen e raporteve dhe zbulimin në kohë të mospërputhjeve.',
      'Çdo biznes ka rrethana të ndryshme. Për mënyrën e duhur të regjistrimit dhe raportimit, konsultohuni me profesionistin tuaj të kontabilitetit.'
    ]
  },
  {
    slug: 'fiskalizimi-dhe-faturat',
    title: 'Faturat dhe fiskalizimi: çfarë duhet të mbajë parasysh biznesi',
    category: 'Fiskalizim',
    excerpt: 'Një proces i rregullt faturimi fillon me të dhënat e sakta dhe ruajtjen e dokumentacionit.',
    publishedAt: '2026-11-22',
    readTime: '3 min lexim',
    paragraphs: [
      'Faturimi është pjesë e përditshme e administrimit të biznesit. Para lëshimit të faturës, kontrolloni të dhënat e klientit, përshkrimin e shërbimit ose mallit dhe informacionin përkatës të biznesit.',
      'Ruani kopjet e faturave dhe dokumentet që mbështesin transaksionet në një vend të organizuar. Një arkiv i rregullt ndihmon në rakordimin e shitjeve dhe në përgjigjen ndaj pyetjeve gjatë kontrolleve të brendshme.',
      'Rregullat dhe kërkesat varen nga aktiviteti dhe legjislacioni në fuqi. Verifikoni udhëzimet aktuale me një profesionist ose burimet zyrtare përpara se të ndryshoni procesin e faturimit.'
    ]
  },
  {
    slug: 'tvsh-dhe-planifikimi',
    title: 'TVSH-ja dhe planifikimi i rrjedhës së parasë',
    category: 'Tatime dhe TVSH',
    excerpt: 'Përfshirja e detyrimeve të pritshme në planin financiar sjell më shumë parashikueshmëri.',
    publishedAt: '2026-11-22',
    readTime: '4 min lexim',
    paragraphs: [
      'Rrjedha e parasë tregon kur fondet hyjnë dhe dalin nga biznesi. Për planifikim më të qartë, mbani veçmas evidencën e shitjeve, blerjeve dhe pagesave që lidhen me TVSH-në.',
      'Rakordoni faturat me pagesat dhe shënoni afatet e pritshme në kalendarin financiar. Kjo ju ndihmon të dalloni herët periudhat kur pagesat e klientëve dhe shpenzimet nuk përputhen.',
      'Trajtimi i TVSH-së mund të ndryshojë sipas transaksionit dhe statusit të biznesit. Përdorni këto hapa si praktikë organizimi dhe kërkoni këshillë profesionale për llogaritjen dhe deklarimin.'
    ]
  }
]
