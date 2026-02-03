import styled from "styled-components"
import ProfileImg from "./assets/ozim.jpg"
import { DashboardOutlined, FacebookOutlined, InfoOutlined, InstagramOutlined, LinkedinOutlined, SendOutlined } from "@ant-design/icons"
import ClockIcon from "./assets/clockIcon.png"
import Diamond from "./assets/diamond.png"
import Tables from "./assets/table.png"
import App from "./assets/app.png"
import Table2 from "./assets/table2.png"
import Contact from "./assets/contact.png"
import Addition from "./assets/addition.png"
import Map from "./assets/map.png"
import Chart from "./assets/chart.png"
import Setting from "./assets/setting.png"
import Menu from "./assets/menu.png"
import Notification from "./assets/notification.png"
import Question from "./assets/question.png"
import Mail from "./assets/mail.png"
import Arrow from "./assets/arrow.png"
import Cloud from "./assets/cloud.png"
import Comment2 from "./assets/comment2.png"



import Person from "./assets/person.png"
import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import ButtonBase from '@mui/material/ButtonBase';
import { data } from "react-router"

import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import SvgIcon from '@mui/joy/SvgIcon';








const AdminDashboardComp = () => {


      const [avatarSrc, setAvatarSrc] = React.useState(undefined);

  const handleAvatarChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      // Read the file as a data URL
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarSrc(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };






  return (
    <div style={{display:"flex"}}>
        <div style={{flex:"1", backgroundColor:"darkblue", height:"109vh"}}>
            <div style={{display:"flex", height:"100px", backgroundColor:"blue", alignItems:'center'}}>
                <Img src={ProfileImg} alt="profile img" />
                <div style={{display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center"}}>
                    <h4 style={{color:"white", marginBottom:"10px", fontSize:"20px"}}>Sardor M</h4>
                    <h6 style={{color:"green", fontSize:"13px"}}>Online</h6>
                </div>
            </div>
            <div style={{borderBottom:"1px solid red", padding:"15px 30px"}}>
                <h3 style={{color:"white", paddingLeft:"20px"}}>General</h3>
            </div>
            <div style={{paddingLeft:"30px", paddingTop:"40px", display:"flex", flexDirection:"column"}}>
                <div style={{display:"flex"}}>
                    <DashboardOutlined style={{color:"yellow"}}/>
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Dashboard</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={ClockIcon} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Widgets</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Diamond} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Elements</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Tables} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Tables</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={App} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Apps</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Table2} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Princing Tables</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Contact} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Contact</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Addition} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Additional Pages</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Map} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Map</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Chart} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Charts</h6>
                </div>
                <div style={{display:"flex", paddingTop:"30px"}}>
                    <img src={Setting} alt="" />
                    <h6 style={{marginLeft:"10px", fontSize:"15px", color:"white"}}>Settings</h6>
                </div>
            </div>
        </div>

        <div style={{display:"flex", flexDirection:"column", flex:"5"}}>
            <div style={{height:"80px", backgroundColor:"darkblue", display:"flex"}}>
                <div style={{flex:"1"}}>
                    <img src={Menu} alt="" style={{background:"orange", height:"50px", marginTop:"2px"}} />
                </div>
                <div style={{flex:"10"}}>
                    <h1 style={{color:"white", paddingTop:"15px", paddingLeft:"20px"}}>Developer</h1>
                </div>
                <div style={{flex:"2", display:"flex", alignItems:"center"}}>
                    <img style={{paddingRight:"10px"}} src={Notification} alt="" />
                    <img style={{paddingRight:"10px"}} src={Question} alt="" />
                    <img src={Mail} alt="" />
                </div>
                <div style={{flex:"3", display:"flex", alignItems:"center", backgroundColor:"orange"}}>
                    <div style={{marginLeft:"50px"}}>
                            <ButtonBase
      component="label"
      role={undefined}
      tabIndex={-1} // prevent label from tab focus
      aria-label="Avatar image"
      sx={{
        borderRadius: '40px',
        '&:has(:focus-visible)': {
          outline: '2px solid',
          outlineOffset: '2px',
        },
      }}
    >
      <Avatar alt="Upload new avatar" src={avatarSrc} />
      <input
        type="file"
        accept="image/*"
        style={{
          border: 0,
          clip: 'rect(0 0 0 0)',
          height: '1px',
          margin: '-1px',
          overflow: 'hidden',
          padding: 0,
          position: 'absolute',
          whiteSpace: 'nowrap',
          width: '1px',
        }}
        onChange={handleAvatarChange}
      />
    </ButtonBase>
                    </div>
                    <div style={{display:"flex", alignItems:"center", marginLeft:"30px"}}>
                        <h4 style={{color:"white", marginBottom:"10px", fontSize:"20px"}}>Sardor M</h4>
                    </div>
                    <div><img src={Arrow} alt="" /></div>
                </div>
                
            </div>
            <div style={{backgroundColor:"lightgray", height:"100vh"}}>
                <div style={{backgroundColor:"white", padding:"20px"}}>
                    <h2 style={{color:"darkblue", paddingLeft:"40px"}}>Dashboard</h2>
                </div>
                <div style={{display:"flex", justifyContent:"space-evenly", margin:"40px" }}>
                    <div style={{backgroundColor:"white", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", height:"250px", width:"250px"}}>
                            <img src={Person} alt="" style={{height:"40px", width:"35px"}}/>
                            <h1 style={{color:"darkblue", marginTop:"6px", marginBottom:"4px"}}>2500</h1>
                            <h5 style={{color:"blue", fontSize:"20px"}}>Welcome</h5>
                    </div>
                    <div style={{backgroundColor:"white", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", height:"250px", width:"250px"}}>
                            <img src={ClockIcon} alt="" style={{height:"40px", width:"40px"}}/>
                            <h1 style={{color:"darkblue", marginTop:"6px", marginBottom:"4px"}}>123.50</h1>
                            <h5 style={{color:"blue",fontSize:"20px"}}>Average Time</h5>
                    </div>
                    <div style={{backgroundColor:"white", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", height:"250px", width:"250px"}}>
                            <img src={Cloud} alt="" style={{height:"40px", width:"35px"}}/>
                            <h1 style={{color:"darkblue", marginTop:"6px", marginBottom:"4px"}}>1.805</h1>
                            <h5 style={{color:"blue",fontSize:"20px"}}>Collections</h5>
                    </div>
                    <div style={{backgroundColor:"white", display:"flex",  flexDirection:"column", justifyContent:"center", alignItems:"center", height:"250px", width:"250px"}}>
                            <img src={Comment2} alt="" style={{height:"40px", width:"35px"}}/>
                            <h1 style={{color:"darkblue", marginTop:"6px", marginBottom:"4px"}}>54</h1>
                            <h5 style={{color:"blue",fontSize:"20px"}}>Comments</h5>
                    </div>
                </div>
                <div style={{display:"flex", justifyContent:"space-evenly"}}>
                    <div style={{width:"260px", marginLeft:"25px"}}>
                        <div style={{backgroundColor:"darkblue", display:"flex", justifyContent:"center", alignItems:"center", height:"50px", padding:"40px 0px"}}>
                            <FacebookOutlined style={{color:"white", fontSize:"50px"}}/>
                        </div>
                        <div style={{display:"flex", backgroundColor:"white", justifyContent:"space-evenly", padding:"10px 0px"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"16px"}}>35</h6>
                                <h5 style={{color:"blue"}}>Friends</h5>
                            </div>
                             <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"8px"}}>128</h6>
                                <h5 style={{color:"blue"}}>Feeds</h5>
                            </div>  
                        </div>
                    </div>

                     <div style={{width:"260px"}}>
                        <div style={{backgroundColor:"blue", display:"flex", justifyContent:"center", alignItems:"center", height:"50px", padding:"40px 0px"}}>
                            <InstagramOutlined style={{color:"white", fontSize:"50px"}}/>
                        </div>
                        <div style={{display:"flex", backgroundColor:"white", justifyContent:"space-evenly", padding:"10px 0px"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"16px"}}>318</h6>
                                <h5 style={{color:"blue"}}>Friends</h5>
                            </div>
                             <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"8px"}}>91</h6>
                                <h5 style={{color:"blue"}}>Likes</h5>
                            </div>  
                        </div>
                    </div>
                     <div style={{width:"260px"}}>
                        <div style={{backgroundColor:"darkblue", display:"flex", justifyContent:"center", alignItems:"center", height:"50px", padding:"40px 0px"}}>
                            <LinkedinOutlined style={{color:"white", fontSize:"50px"}}/>
                        </div>
                        <div style={{display:"flex", backgroundColor:"white", justifyContent:"space-evenly", padding:"10px 0px"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"16px"}}>3</h6>
                                <h5 style={{color:"blue"}}>Friends</h5>
                            </div>
                             <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"8px"}}>1</h6>
                                <h5 style={{color:"blue"}}>Posts</h5>
                            </div>  
                        </div>
                    </div>
                     <div style={{width:"260px", marginRight:"40px"}}>
                        <div style={{backgroundColor:"purple", display:"flex", justifyContent:"center", alignItems:"center", height:"50px", padding:"40px 0px"}}>
                            <SendOutlined style={{color:"white", fontSize:"50px"}}/>
                        </div>
                        <div style={{display:"flex", backgroundColor:"white", justifyContent:"space-evenly", padding:"10px 0px"}}>
                            <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"16px"}}>121</h6>
                                <h5 style={{color:"blue"}}>Friends</h5>
                            </div>
                             <div style={{display:"flex", flexDirection:"column"}}>
                                <h6 style={{color:"#0621a7", paddingLeft:"8px"}}>3</h6>
                                <h5 style={{color:"blue"}}>Stories</h5>
                            </div>  
                        </div>
                    </div>
                    
                </div>

                <div style={{marginTop:"50px"}}>
                    <Box
      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}
    >
      <Typography
        startDecorator={
          <Box
            component="span"
            sx={{
              bgcolor: 'neutral.400',
              width: '0.5em',
              height: '0.5em',
              borderRadius: '50%',
            }}
          />
        }
      >
        Inactive
      </Typography>
      <Typography
        startDecorator={
          <Typography textColor="text.secondary" sx={{ fontSize: 'lg' }}>
            $
          </Typography>
        }
        sx={{ fontSize: 'xl4', lineHeight: 1, alignItems: 'flex-start' }}
      >
        25
      </Typography>
      <Typography
        level="body-sm"
        startDecorator={<InfoOutlined />}
        sx={{ alignItems: 'flex-start', maxWidth: 240, wordBreak: 'break-all' }}
      >
        This example demonstrates multiple lines of the text.
      </Typography>
      <Typography
        variant="soft"
        color="danger"
        startDecorator="🚨"
        sx={{ fontSize: 'sm', '--Typography-gap': '0.5rem', p: 1 }}
      >
        Simple alert using only Typography.
      </Typography>
      <Typography color="success">
        <SvgIcon fontSize="md" sx={{ m: '-2px', mr: '2px' }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"
            />
          </svg>
        </SvgIcon>
        +8.2%
        <Typography level="body-xs" sx={{ ml: 1 }}>
          Since last month
        </Typography>
      </Typography>
    </Box>
                </div>
            </div>
        </div>
    </div>
  )
}

export default AdminDashboardComp

const Img = styled.img`
    height: 70px;
    width: 70px;
    border-radius: 50px;
    margin-left: 30px;
    margin-right: 8px;
`