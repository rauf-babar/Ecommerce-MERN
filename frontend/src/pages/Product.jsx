import React, { useContext, useEffect, useState } from 'react';
import LatestCollection from '../component/LatestCollection';
import BestSeller from '../component/BestSeller';
import { shopDataContext } from '../context/ShopContext';

function Product() {
  const { products } = useContext(shopDataContext);
  const [latestProducts, setLatestProducts] = useState([]);
  const [bestSellerProducts, setBestSellerProducts] = useState([]);

  useEffect(() => {
    if (products && products.length > 0) {
      // Get latest products (first 8)
      const latest = products.slice(0, 8);
      setLatestProducts(latest);

      // Get bestseller products, excluding those already in latest
      const latestIds = latest.map(item => item._id);
      const bestSellers = products.filter(item => item.bestseller && !latestIds.includes(item._id));
      
      // If we don't have enough unique bestsellers, add some from latest
      if (bestSellers.length < 5) {
        const additionalBestSellers = products.filter(item => item.bestseller && latestIds.includes(item._id));
        bestSellers.push(...additionalBestSellers);
      }
      
      setBestSellerProducts(bestSellers.slice(0, 8));
    }
  }, [products]);

  return (
    <div className='w-full min-h-screen bg-gradient-to-l from-[#141414] to-[#0c2025] flex items-center justify-start flex-col py-8 px-4'>
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-400/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-blue-400/3 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className='w-full max-w-7xl mx-auto space-y-16'>
        <div className='w-full flex items-center justify-center'>
          <LatestCollection products={latestProducts} />
        </div>
        <div className='w-full flex items-center justify-center'>
          <BestSeller products={bestSellerProducts} />
        </div>
      </div>
    </div>
  );
}

export default Product;

