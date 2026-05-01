import React from 'react'
import { useState } from 'react'
import { Button, Box, Modal } from '@mui/material';


function STONE() {
  const choices = ["Stone", "Paper", "Scissor"];

  const images = {
    Stone: "./stone.png",
    Paper: "./paper.png",
    Scissor: "./scissor.png"
  };

  // choices store 
  const [UserChoice, setUserChoice] = useState("");
  const [ComputerChoice, setComputerChoice] = useState("");
  const [Result, setResult] = useState("");

  // Result ku Modal use 
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [play, setplay] = useState(false);

  let gamePlay = (Choice) => {
    setUserChoice(Choice);
    let RandomChoice = choices[Math.floor(Math.random() * 3)];
    setComputerChoice(RandomChoice);

    // game condition 
    setTimeout(() => {
      if (Choice === RandomChoice) {
        setResult("Draw");
      }
      else if ((Choice === "Stone" && RandomChoice === "Scissor") || (Choice === "Scissor" && RandomChoice === "Paper") || (Choice === "Paper" && RandomChoice === "Stone")) {
        setResult("you win");
      }
      else {
        setResult("you loss");
      }
       
      //modal open agum
      handleOpen();
    }, 400)

  }
  return (
    <>
      <Box
        sx={{

          backgroundImage: "url(/background.png)",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          justifyContent: 'space-evenly  ',
          alignItems: "center",

        }}
      >

        {!play && (
          <Button variant="contained" onClick={() => setplay(true)} style={{
            backgroundColor: "red",
            padding: "10px 25px 10px 25px",
            "&:hover": {
              boxShadow: "0 6px 15px rgba(174, 0, 0, 0.3)"
            }
          }}>Play</Button>
        )}

        {/* result print pannirukan  */}
        <Modal open={open} onClose={handleClose}>
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              backgroundColor: "rgba(0,0,0,0.6)",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              boxShadow: 24,
              color: "white"

            }}
          >
            <h2 >{Result}</h2>

            <div style={{
              display: "flex",
              gap: "20px",
              alignItems: "center",
              justifyContent: "center"
            }}>

              <img src={images[UserChoice] || ""} style={{ width: "12rem" }} />
              <span>VS</span>
              <img src={images[ComputerChoice] || ""} style={{ width: "12rem" }} />
            </div>

            <Button variant="contained" onClick={handleClose}
              sx={{
                marginTop: "20px", backgroundColor: "red",
                padding: "10px 25px 10px 25px",
              }}>
              Close
            </Button>
          </Box>
        </Modal>

        {/* play button  */}

        {play && (<div id='buttons'> 
             {/* option buttons */}

          <Button variant="contained" onClick={() => gamePlay("Stone")}
           sx={{
          backgroundColor: 'transparent',
          borderRadius: "50%"
          }}><img src="./stone.png" alt="" /> </Button>

          <Button variant="contained" onClick={() => gamePlay("Paper")}
            sx={{
              backgroundColor: 'transparent',
              borderRadius: "50%"
            }}>  <img src="./paper.png" alt="" /> </Button>

          <Button variant="contained" onClick={() => gamePlay("Scissor")}
           sx={{
            backgroundColor: 'transparent',
            borderRadius: "50%"
          }}> <img src="./scissor.png" alt="" /></Button>
          </div>)}



      </Box>
    </>
  )
}

export default STONE
