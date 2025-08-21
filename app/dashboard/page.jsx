'use client'
import React, { useEffect, useState } from 'react'
import { Button } from '../../components/ui/button';
import EmptyState from './_components/EmptyState';
import Link from 'next/link';
import VideoList from './_components/VideoList';
import { useUser } from '@clerk/nextjs';
import { VideoData } from '../../configs/schema';
import { db } from '../../configs/db';
import { eq } from 'drizzle-orm';

function Dashboard() {
  const [videoList, setVideoList] = useState([]);
  const {user}=useUser();
  useEffect(() => {
  user && getVideoList();
}, [user]);

/**
 */
const useremail=user?.primaryEmailAddress?.emailAddress;
  console.log("user",useremail)

const getVideoList = async () => {
  const result = await db.select().from(VideoData)
    .where(eq(VideoData.createdBy,useremail));
  console.log("here result",result);
  setVideoList(result);
};
  return (
    <div>
      <div className='p-8 flex justify-between items-center'>
        <h2 className="font-bold text-2xl text-primary">Dashboard</h2>
        <Link href={'dashboard/create-new'}>
          <Button className='pr-7'>+ Create New</Button>
        </Link>
      </div>

      {videoList.length === 0&& (
        <div>
          <EmptyState />
        </div>
      )}
      <VideoList videoList={videoList}/>
    </div>
  );
}

export default Dashboard;
