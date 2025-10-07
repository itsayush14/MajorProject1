const User = require("../models/user.js");


module.exports.signupRenderForm = (req,res) => { 
    res.render("users/signup.ejs");
};

module.exports.signup = async (req,res) => { 

   try{  let {username , password , email} = req.body;
    const newUser = new User ({username , email});
    const registredUser = await User.register(newUser , password);
    req.login(registredUser , (err) => { 
     if(err){ 
        return next(err);
     }
     req.flash("success" , "Welcome to Homyfy!") ;
    res.redirect("/listings");
    });
    } catch(e) { 
    req.flash("error" , e.message);
    res.redirect("/signup");
}
};

module.exports.loginRenderForm = (req,res) => { 
    res.render("users/login.ejs");
};

module.exports.login =  async (req,res) => { 
    req.flash("success" , "Welcome back to Homyfy!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
};

module.exports.logout =  (req,res,next) => { 
    req.logout((err) => { 
        if(err) { 
            return next(err);
        }

        req.flash("error" , "logged you out!");
        res.redirect("/listings");
    });
};