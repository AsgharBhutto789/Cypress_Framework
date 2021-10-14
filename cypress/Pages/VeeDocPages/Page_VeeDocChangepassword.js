import {Action_Class} from "../../Actions/Page_Actions" 

const action = new Action_Class

export class VeeDoc_ChangePasswordPage{

//Change Password locators

profile_icon = '.name-thumb'

changePassword_tab = '//div[contains(text(),"Change Pass")]'

currentPassword = 'input[formcontrolname="passold"]'

newPassword = 'input[formcontrolname="pass"]'

confirmPassword = 'input[formcontrolname="passconfirm"]'

changePass_btn = '.btn-vm-auth'


//Function for Change password
changePassword(oldPass, newPass){

    action.ClickElement(this.profile_icon)
    action.wait()
    action.ClickElement(this.profile_icon)
    action.ClickElementBy_Xpath(this.changePassword_tab)
    action.wait()
    action.ClickElementBy_Xpath(this.changePassword_tab)
    action.wait()
    action.SetText(this.currentPassword, oldPass)
    action.SetText(this.newPassword, newPass)
    action.SetText(this.confirmPassword, newPass)

    action.wait()
    action.ClickElement(this.changePass_btn)

    }

//Function for Reverting Change password
revertPassword(newPass, oldPass){

    action.ClickElement(this.profile_icon)
    action.wait()
    action.ClickElement(this.profile_icon)
    action.ClickElementBy_Xpath(this.changePassword_tab)
    action.wait()
    action.ClickElementBy_Xpath(this.changePassword_tab)
    action.wait()
    action.SetText(this.currentPassword, newPass)
    action.SetText(this.newPassword, oldPass)
    action.SetText(this.confirmPassword, oldPass)

    action.wait()
    action.ClickElement(this.changePass_btn)

    }

}