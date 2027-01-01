type Story = { title: string[], lead: string[] }
export function pageInfo(lang: string, slug: string, story: Story){
 const i=lang==='en'?1:0
 const host='https://xarsenn.github.io/MoneyAtlas/'
 return {title:story.title[i],description:story.lead[i],url:host+lang+'/'+slug+'/',other:i?'zh':'en',host}
}
