const log = require("../Schema/loginschema");
const save = async (req, res) => {
  try {
    const data = new log({
      Name: req.body.Name,
      Username: req.body.Username,
      email: req.body.email,
      password: req.body.password,
      phno:req.body.phno,
      address:req.body.address,
    });
    const log1 = await data.save();
    res.status(200).json({
      message: "Connected Succesfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error,
    });
  }
};
 const login = async (req, res) => {
  try {
    const user = await log.findOne({ email: req.body.email });

    if (!user) {
      return res.status(400).json({ message: "Email does not match" });
    }

    if (user.password !== req.body.password) {
      return res.status(400).json({ message: "Invalid password" });
    }
    return res.status(200).json({
      message: "Login Successful",
      id: user._id,
      empstatus: user.empstatus
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const find = async (req, res) => {
    admin.find({}).then((result)=>{
      res.status(200).json({
        message: "Connected Successfuly",
        sample:result
      })
    
    })
      .catch((error) => {
            res.status(500).json({ message: error });
          });
    };

       const findbyid = async (req, res) => {
          const id = req.params.id;
          log.findById({_id:id}).then((result)=>{
            res.status(200).json({
              message: "Connected Successfuly",fdres:result
            })
              })
                  .catch((error)=>{
              res.status(500).json({
                message : error
            })
          })
          };
    const updatebyid = async (req, res) => {
  const id = req.params.id;
  const { title, author, content, date, email, password } = req.body;
  admin
    .findByIdAndUpdate(
      id,
      { title, author, content, date, email, password },
      { new: true }
    )
    .then((result) => {
      res.status(200).json({
        message: "Updated Succesfully",
        sample: result,
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};

const deletebyid = async (req, res) => {
  const id = req.params.id;
  admin
    .findByIdAndDelete(id)
    .then((result) => {
      res.status(200).json({
        message: "Deleted Successfully",
      });
    })
    .catch((error) => {
      res.status(500).json({ message: error });
    });
};
module.exports = {
  save,
    find,
    findbyid,
    updatebyid,
    deletebyid,
    login
};