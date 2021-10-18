import {Action_Class} from "../../Actions/Page_Actions" 

const action = new Action_Class

export class VeeDoc_ProfilePage{

// Following are the Locators for Profile Update Pages

//Profile update Locators
    profile_icon = '.name-thumb'

    edit_btn = '//span[contains(text(),"Edit")]'

    firstname = 'input[data-placeholder="First Name"]'

    lastname = 'input[data-placeholder="Last Name"]'

    zipcode ='input[data-placeholder="Zipcode"]'

    practicegroup = 'input[data-placeholder="Practice Group"]'

    update_btn = '.btn-vm-auth'

    goback_btn = '//span[contains(text(),"Go")]'

    verify_namechanges = '//table[1]/tr[1]/td'

    verify_groupchange = '//table[2]/tr[4]/td'

    verify_zipchange = '//table[3]/tr[5]/td'
 //

    //Function for Edit Profile
    editProfile(){
        action.wait()
        action.ClickElement(this.profile_icon)
        action.wait()
        action.ClickElement(this.profile_icon)
        action.wait()
        action.ClickElementBy_Xpath(this.edit_btn)

        }

    //Function for Navigate to back
    goBack(){

      action.wait()
      action.ClickElementBy_Xpath(this.goback_btn)
      action.wait()


        }


  //Function for Profile Update
    updateProfilechanges(fname, lname, zip, pgroup){

    action.wait()
    action.ClearText(this.firstname)
    action.SetText(this.firstname, fname)
    action.ClearText(this.lastname)
    action.SetText(this.lastname, lname)
    action.ClearText(this.zipcode)
    action.SetText(this.zipcode, zip)
    action.ClearText(this.practicegroup)
    action.SetText(this.practicegroup, pgroup)

    action.wait()
    action.ClickElement(this.update_btn)

    }

  //Function for Back to original form for profile
  revertProfile(fname, lname, zip, pgroup){

    action.wait()
    action.ClearText(this.firstname)
    action.SetText(this.firstname, fname)
    action.ClearText(this.lastname)
    action.SetText(this.lastname, lname)
    action.ClearText(this.zipcode)
    action.SetText(this.zipcode, zip)
    action.ClearText(this.practicegroup)
    action.SetText(this.practicegroup, pgroup)

    action.wait()
    action.ClickElement(this.update_btn)

    }

}