import SchoolCard from '@/components/SchoolCard';
import { db } from '@/db'

export default async function Home() {
  const result = await db.execute("select * from school");
  const schools = result[0];
  return (
   <main>
    <section className='grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-x-10 md:gap-y-7 xl:px-20 lg:px-14 md:px-8 px-4 xl:py-20 md:py-14 py-10'>
      {
        schools?.map(({id, name, image, address, city})=>(
          <SchoolCard key={id} name={name} image={image} address={address} city={city} />
        ))
      }
    </section>
   </main>
  );
}
