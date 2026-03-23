import React, { useEffect, useState } from 'react'
import NewsCard from './NewsCard'




const News = () => {

    const [items, setItems] = useState([]);

    const fetchArticles = () => {
        const mockData =  [
           {
               "title": "Dow tops 44,000 for first time, S&P 500 closes at record high to cap election week rally: Live updates",
               "snippet": "The stock market climbed to another round of records on Friday, as the Dow and S&P 500 wrapped up their best week in a year after Donald Trump's election ...",
               "publisher": "CNBC",
               "timestamp": "1731022080000",
               "newsUrl": "https://www.cnbc.com/2024/11/07/stock-market-today-live-updates.html",
               "images": {
                   "thumbnail": "1.png",
                   "thumbnailProxied": "https://img.devisty.store/newsimage/CC8iI0NnNXBVMTl0ZW5CdmQzSkZVbGxzVFJDZkF4ampCU2dLTWdB"
               }
           },
           
           {
               "title": "After Trump Win, Hollywood Prepares for Megamergers — and Volatility",
               "snippet": "On Nov. 7, a day after Donald Trump's victory, Warner Bros. Discovery chief David Zaslav delivered a message: It's open season on dealmaking.",
               "publisher": "Hollywood Reporter",
               "timestamp": "1731085103000",
               "newsUrl": "https://www.hollywoodreporter.com/business/business-news/trump-hollywood-deals-mergers-1236056410/",
               "images": {
                   "thumbnail": "https://news.google.com/api/attachments/CC8iK0NnNHRUWGRHUVVaWVduSkhSVVprVFJDZkF4amlCU2dLTWdhbFJZVE5JUVU=-w280-h168-p-df-rw",
                   "thumbnailProxied": "https://img.devisty.store/newsimage/CC8iK0NnNHRUWGRHUVVaWVduSkhSVVprVFJDZkF4amlCU2dLTWdhbFJZVE5JUVU"
               },
               "hasSubnews": false
           },
           {
               "title": "5 Things to Know Before the Stock Market Opens",
               "snippet": "Stock futures were nmostly lower in early trading as momentum from the election faded following the Fed's expected move to cut interest rates.",
               "publisher": "Investopedia",
               "timestamp": "1731070027000",
               "newsUrl": "https://www.investopedia.com/5-things-to-know-before-the-stock-market-opens-november-8-2024-8742070",
               "images": {
                   "thumbnail": "https://news.google.com/api/attachments/CC8iK0NnNXVlWEpIZG1aTWVsbE5la3R4VFJEUEF4aVhCU2dLTWdhdEpaVE9GUW8=-w280-h168-p-df-rw",
                   "thumbnailProxied": "https://img.devisty.store/newsimage/CC8iK0NnNXVlWEpIZG1aTWVsbE5la3R4VFJEUEF4aVhCU2dLTWdhdEpaVE9GUW8"
               },
               "hasSubnews": false
           },
           {
               "title": "Mortgage rates are likely to stay high after Trump's election win—despite Fed rate cuts",
               "snippet": "Recent interest rate cuts have brought relief to credit card, personal loan and auto borrowers, but homebuyers are unlikely to catch a break as mortgage ...",
               "publisher": "CNBC",
               "timestamp": "1731011913000",
               "newsUrl": "https://www.cnbc.com/2024/11/07/why-mortgage-rates-keep-climbing-despite-fed-interest-rate-cuts.html",
               "images": {
                   "thumbnail": "https://news.google.com/api/attachments/CC8iI0NnNTBiRlpXVlRsaGRYYzBNek5LVFJDZkF4ampCU2dLTWdB=-w280-h168-p-df-rw",
                   "thumbnailProxied": "https://img.devisty.store/newsimage/CC8iI0NnNTBiRlpXVlRsaGRYYzBNek5LVFJDZkF4ampCU2dLTWdB"
               },
               "hasSubnews": false
           }
       ]
       try{ 
        setItems(mockData);
       }
       catch{
        console.log("Something")
       }
   };

   useEffect(
    () => {
        fetchArticles() ;
    } , []
   )
    
  return (

    <div className='mt-[100px] w-full text-center'>
        <div className='font-bold text-4xl underline mb-10'>
            Recent Top Voices
        </div>
   
    <div className="  p-6  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        
    {items?.map((article, index) => (
      <NewsCard
        key={index}
        image={article.images?.thumbnail}  // Access the thumbnail here
        title={article.title}
        snippet={article.snippet}
        publisher={article.publisher}
        url={article.newsUrl}
        publishedAt={article.timestamp}
      />
    ))}
  </div>
  </div>
  )
}

export default News

