import React from 'react'
import { Button } from '@mui/material';
import { RiFileEditFill } from "react-icons/ri";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';


const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  maxHeight: "80vh",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
};



const Edit = () => {

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


  const handleRemoveSkill = (data) => {

    setFormData({ ...formData, skills: skills.filter(item => item !== data) })

  }
  
  const renderStepContent = (step) => {
        switch (step) {
            case 0: return (
                <div>
                    <h3>Personal Information</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-name" label="Name" variant="standard" value={formData?.personalDetails.name} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, name: e.target.value } })} />
                        <TextField id="standard-job" label="Job Title" variant="standard" value={formData?.personalDetails.jobTitle} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, jobTitle: e.target.value } })} />
                        <TextField id="standard-location" label="Location" variant="standard" value={formData?.personalDetails.location} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, location: e.target.value } })} />
                    </div>
                </div>
            )
            case 1: return (
                <div>
                    <h3>Contact Information</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-email" label="Email" variant="standard" value={formData?.personalDetails.email} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, email: e.target.value } })} />
                        <TextField id="standard-phone" label="Phone Number" variant="standard" value={formData?.personalDetails.phone} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, phone: e.target.value } })} />
                        <TextField id="standard-github" label="Github Link" variant="standard" value={formData?.personalDetails.github} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, github: e.target.value } })} />
                        <TextField id="standard-linkedin" label="Linkedin Profile Link" variant="standard" value={formData?.personalDetails.linkedIN} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, linkedIN: e.target.value } })} />
                        <TextField id="standard-portfolio" label="Portfolio Link" variant="standard" value={formData?.personalDetails.portfolio} onChange={(e) => setFormData({ ...formData, personalDetails: { ...formData.personalDetails, portfolio: e.target.value } })} />
                    </div>
                </div>
            )
            case 2: return (
                <div>
                    <h3>Education</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-course" label="Course" variant="standard" value={formData?.education.course} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, course: e.target.value } })} />
                        <TextField id="standard-college" label="College" variant="standard" value={formData?.education.college} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, college: e.target.value } })} />
                        <TextField id="standard-university" label="University" variant="standard" value={formData?.education.university} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, university: e.target.value } })} />
                        <TextField id="standard-year" label="Year of passout" variant="standard" value={formData?.education.yop} onChange={(e) => setFormData({ ...formData, education: { ...formData.education, yop: e.target.value } })} />

                    </div>
                </div>
            )
            case 3: return (
                <div>
                    <h3>Work Experiance</h3>
                    <div className=' d-flex row ms-2'>
                        <TextField id="standard-jobName" label="Job or Internship" variant="standard" value={formData?.experiance.jobname} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, jobname: e.target.value } })} />
                        <TextField id="standard-company" label="Company name" variant="standard" value={formData?.experiance.company} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, company: e.target.value } })} />
                        <TextField id="standard-jobLocation" label="Location" variant="standard" value={formData?.experiance.joblocation} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, joblocation: e.target.value } })} />
                        <TextField id="standard-duration" label="Duration" variant="standard" value={formData?.experiance.duration} onChange={(e) => setFormData({ ...formData, experiance: { ...formData.experiance, duration: e.target.value } })} />

                    </div>
                </div>
            )
            case 4: return (
                <div className=' ps-2'>
                    <h3>Skills</h3>
                    <Box sx={{ width: '100%' }}>
                        <Stack spacing={2}>
                            <TextField onChange={e => setAddSkill(e.target.value)} id="standard-skills" label="Add Skill" variant="standard" />
                            <Button onClick={() => addSkilll(addSkill)} sx={{ maxWidth: "40px" }} variant='text'>Add</Button>
                        </Stack>
                        <div>
                            <h5 className=' mt-2'>Suggetions:</h5>
                            {sugg?.map(item => (
                                <Button onClick={() => addSkilll(item)} className=' me-2' variant="outlined" size='small'>{item}</Button>
                            ))}

                        </div>
                        <div>
                            <h5 className=' mt-4'>Added Skills</h5>
                            {
                                skills.length > 0 ? skills.map((item, index) => (
                                    <span key={index} className=' btn btn-primary p-1 ps-2 pe-0 me-1'>{item} <button onClick={() => handleRemoveSkill(item)} className=' ms-2 btn btn-danger ps-1 pe-1 me-2 pt-0 pb-0 text-white'>X</button></span>
                                )) : ""
                            }
                        </div>
                    </Box>
                </div>
            )
            case 5: return (

                <div>
                    <h3>Professional Summary</h3>
                    <div className=' d-flex row p-3'>
                        <TextField
                            id="standard-multiline-static"
                            label="Write a short summary of yourself"
                            multiline
                            rows={4}
                            defaultValue="Eg: I am passionate professional full stack developer."
                            variant="standard"
                            value={formData?.summary}
                            onChange={e => setFormData({ ...formData, summary: e.target.value })}
                        />
                    </div>
                </div>

            )
            default: return null
        }
    }

  

  return (
    <div>
      <Button onClick={handleOpen} className=' fs-3'><RiFileEditFill /></Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Details
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>
            <div>
              <h3>Personal Information</h3>
              <div className=' d-flex row ms-2'>
                <TextField id="standard-name" label="Name" variant="standard" />
                <TextField id="standard-job" label="Job Title" variant="standard" />
                <TextField id="standard-location" label="Location" variant="standard" />

              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>
            <div>
              <h3>Contact Information</h3>
              <div className=' d-flex row ms-2'>
                <TextField id="standard-email" label="Email" variant="standard" />
                <TextField id="standard-phone" label="Phone Number" variant="standard" />
                <TextField id="standard-github" label="Github Link" variant="standard" />
                <TextField id="standard-linkedin" label="Linkedin Profile Link" variant="standard" />
                <TextField id="standard-portfolio" label="Portfolio Link" variant="standard" />

              </div>
            </div>
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div>
              <h3>Education</h3>
              <div className=' d-flex row ms-2'>
                <TextField id="standard-course" label="Course" variant="standard" />
                <TextField id="standard-college" label="College" variant="standard" />
                <TextField id="standard-university" label="University" variant="standard" />
                <TextField id="standard-year" label="Year of passout" variant="standard" />

              </div>
            </div>


          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div>
              <h3>Work Experiance</h3>
              <div className=' d-flex row ms-2'>
                <TextField id="standard-jobName" label="Job or Internship" variant="standard" />
                <TextField id="standard-company" label="Company name" variant="standard" />
                <TextField id="standard-jobLocation" label="Location" variant="standard" />
                <TextField id="standard-duration" label="Duration" variant="standard" />

              </div>
            </div>

          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div className=' ps-2'>
              <h3>Skills</h3>
              <Box sx={{ width: '100%' }}>
                <Stack spacing={2}>
                  <TextField id="standard-skills" label="Add Skill" variant="standard" />
                  <Button sx={{ maxWidth: "40px" }} variant='text'>Add</Button>
                </Stack>
                <div>
                  <h5>Suggetions:</h5>
                  <Button variant="outlined" size='small'>React</Button>
                </div>
              </Box>
            </div>

          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 4 }}>

            <div>
              <h3>Professional Summary</h3>
              <div className=' d-flex row p-3'>
                <TextField
                  id="standard-multiline-static"
                  label="Write a short summary of yourself"
                  multiline
                  rows={4}
                  defaultValue="Eg: I am passionate professional full stack developer."
                  variant="standard"
                />
              </div>
            </div>
          </Typography>
          <Button>Update</Button>
        </Box>
      </Modal>
    </div>
  )
}

export default Edit