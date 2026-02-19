import { Box, Container, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { colors } from "../../constants/colors";
import Videos from "../Videos/Videos";
import { ApiService } from "../../service/api.service";

const Search = () => {
  const [videos, setVideos] = useState([]);
  const { id } = useParams();

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await ApiService.fetching(
          `search?part=snippet&q=${id}&type=video&maxResults=15`,
        );
        // console.log(data);
        setVideos(data);
      } catch (error) {
        console.log(error);
      }
    };  
    getData();
  }, [id]);

  return (
    <Box p={2} sx={{height: '90vh'}}>
      <Container maxWidth={'90%'}>
        <Typography variant="h4" fontWeight={'bold'} mb={2}>
          Search results for <span style={{color: colors.secondary}}>{id}</span> vidoes
        </Typography>
        <Videos videos={videos}/>
      </Container>
    </Box>
  );
};

export default Search;
