import { NavLink, useParams } from "react-router-dom";
import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { ApiService } from "../../service/api.service";

const Channel = () => {
  const [channelDetail, setChannelDetail] = useState(null);
  const channelId = useParams();

  useEffect(() => {
    const getChannelData = async () => {
      try {
        const data = await ApiService.fetching(
          `channels?part=snippet%2Cstatistics&id=${channelId}`,
        );
        console.log(data)
        setChannelDetail(data)
      } catch (error) {
        console.log(error);
      }
    };
    getChannelData();
  }, [channelId]);

  console.log(channelDetail)

  return <h1>BU kanal id si:</h1>;
};

export default Channel;
