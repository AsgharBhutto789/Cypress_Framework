import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class

export class VeeAdmin_profileUpdate
{
    //Function for clicking on user manangement tab
    profile_tab = 'span[id="user-name-last-initial"]'
    changePassword_tab = '//div[text()=" Change Password "]'
    currentPassword = 'input[data-placeholder="Current Password"]'
    newPassword ='input[data-placeholder="New Password"]'
    confirmPassword = 'input[data-placeholder="Confirm Password"]'
    changePassword_btn = '.btn-vm-auth'
   

//Function for Profile Update
changePassword(oldPass, newpass)
{  
    action.ForceEnableElement(this.profile_tab)
    action.wait()
    action.ForceEnableElementBy_Xpath(this.changePassword_tab)
    action.wait()
    action.SetText(this.currentPassword, oldPass)
    action.SetText(this.newPassword, newpass)
    action.SetText(this.confirmPassword, newpass)

    action.wait()
    action.ClickElement(this.changePassword_btn)
    
}
}