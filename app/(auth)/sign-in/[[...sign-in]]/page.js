import { SignIn } from '@clerk/nextjs'
import Image from 'next/image';

export default function Page() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2">
      <div>
     <div className="relative h-screen w-full">
  <Image
    src="/signin.jpg"
    alt="login"
    className="object-cover"
    priority
    width={800} // or remove and use `fill`
    height={1200}

  />
</div>
      </div>
      <div className="flex justify-center items-center h-screen">
        <SignIn />
      </div>
    </div>
  );
}