import React, { useState } from 'react'
import Stack from '@mui/material/Stack';
import { Button } from '@mui/material';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Link, Divider } from '@mui/material';
import Edit from "./Edit"
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addResumeHistoryAPI } from '../services/allAPI';
//import { image } from 'html2canvas/dist/types/css/types/image';


const Preview = ({ formData, setFormData }) => {

  const { personalDetails, education, experiance, skills, summary } = formData
  const [downloaded,setdowload]=useState(false)
  const [ubdate,setubdate]=useState({})

  const ubdateData=(data)=>{
    setubdate(data)
  }

  const downloadPdf=async()=>{

    //alert("downloaded")

    const input=document.getElementById("result")//get element by its id
    const canvas= await html2canvas(input,{scale:2})// converting it to canvas
    const imgData=canvas.toDataURL("image/png")// converting to image url

    //creating pdf

    const pdf=new jsPDF('p','mm','a4')//create object
    const pdfWidth=pdf.internal.pageSize.getWidth()
    const pdfHeigth=(canvas.height*pdfWidth)/canvas.width

    pdf.addImage(imgData,"PNG",0,0,pdfWidth,pdfHeigth)
    pdf.save("resume.pdf")


    try{

      const res= await addResumeHistoryAPI(formData)
      

    }catch(err){
      console.log(err);
      
    }


  }


  return (
    <div className=' p-4'>

      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "flex-end",
          alignItems: "center",
        }}
      >
        <Button onClick={downloadPdf} className=' fs-3'><FaFileDownload /></Button>
        <Edit />
        <Link href="/history"><Button className=' fs-3'><FaHistory /></Button></Link>


      </Stack>

      {/* box */}
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width:'100%',
            maxWidth: 700,
            // height: 200,
            marginTop: 5,
            padding: 5,
            borderRadius: 2,
            boxSizing: 'border-box'
          },
        }}
      >
        <Paper id="result" elevation={5} className=' text-center'>

          <Typography variant="h4" align='center' component='h2'>
            {formData.personalDetails.name || "Name"}
          </Typography>
          <Typography variant="subtitle1" align='center' color='#00b0ff' >
            {formData.personalDetails.jobTitle || "Job"}
          </Typography>
          <Typography variant="body1" align='center' >
            {formData.personalDetails.email || "user@gmail.com"} | {formData.personalDetails.phone || "98765432"} | {formData.personalDetails.location || "kochi"}
          </Typography>
          <Typography variant="body2" align='center' mb={3} >
            <Link href={formData.personalDetails.github} target="_blank" className=' me-2' >Github</Link>
            <Link href={formData.personalDetails.linkedIN} target="_blank" className=' me-2'>LinkedIn</Link>
            <Link href={formData.personalDetails.portfolio} target="_blank" >Portfolio</Link>
          </Typography>

          {/* Summary */}
          <Divider className=' mt-4'>Summary</Divider>
          <Typography align='center' >
            {formData.summary || "I am passionate professional full stack developer."}
          </Typography>

          {/* Education */}
          <Divider className=' mt-4'>Education</Divider>
          <Typography align='center' variant='h6' >
            {formData.education.course || "Course"}
          </Typography>
          <Typography>{formData.education.college || "College "}| {formData.education.university || "University"} | {formData.education.yop || "2025"}</Typography>

          {/* professional experiance */}
          <Divider className=' mt-4'>Professional Experiance</Divider>
          <Typography align='center' variant='h6' >
            {formData.experiance.jobname || "Job"}
          </Typography>
          <Typography>{formData.experiance.company || "Company"} | {formData.experiance.joblocation || "Location"} | {formData.experiance.duration || "Duration"}</Typography>

          {/* Skills */}
          <Divider className=' mt-4 mb-2'>Skills</Divider>
          <Stack direction={'row'} justifyContent={'space-evenly'} sx={{flexWrap:"wrap"}}>

            {skills.length > 0 ? skills.map(item => (
            <Button variant='contained'>{item}</Button>
            )) : ""}
          </Stack>

        </Paper>
      </Box>

    </div>
  )
}

export default Preview