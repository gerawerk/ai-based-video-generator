"use client";
import React, { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../../components/ui/select";
import {Textarea} from '../../../../components/ui/textarea'
const SelectTopic = ({onUserSelect}) => {
  const options = [
  "Historical Facts",
  "Bed Time Story",
  "Motivational",
  "Fun Facts",
  "Custom Prompt",
  "Random AI Story",
  "Scary Story",
];
const [SelectedOption,Setselectedoption]=useState();
return (
    <div>
      <h2 className="font-bold text-2xl text-primary">Content</h2>
      <p className="text-gray-500">What is the topic of your video</p>
      <Select onValueChange={(value)=>{Setselectedoption(value)
        value!="Custom Prompt" && onUserSelect('topic',value)
      }}>
        <SelectTrigger className="w-full p-6 mt-2 text-lg">
          <SelectValue placeholder="Content Type" />
        </SelectTrigger>
        <SelectContent>
          {options.map((item, index) => (
            <SelectItem key={index} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {SelectedOption === "Custom Prompt" && (
  <Textarea onchange={(e)=>onUserSelect('topic',e.target.value)} className="mt-3" placeholder="Write prompt on which you want to generate video" />
)}
    </div>
  );
}

export default SelectTopic
