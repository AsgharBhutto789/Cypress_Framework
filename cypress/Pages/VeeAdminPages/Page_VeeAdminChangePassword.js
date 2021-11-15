import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class

export class VeeAdmin_ChangePassword
{
    //Function for clicking on user manangement tab
    profile_tab = 'span[id="user-name-last-initial"]'
    changePassword_tab = '//div[text()=" Change Password "]'
    currentPassword = 'input[data-placeholder="Current Password"]'
    newPassword ='input[data-placeholder="New Password"]'
    confirmPassword = 'input[data-placeholder="Confirm Password"]'
    changePassword_btn = 'button[class= "btn-vm-auth"]'
    Logout = 'i[class= "icon_vm_logout"]'

//Function for clicking on user manangement tab
changePass(oldPass, newpass)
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

//Function for Reverting Change password
revertPassword(newpass, oldPass){

   
    action.ForceEnableElement(this.profile_tab)
    action.ForceEnableElementBy_Xpath(this.changePassword_tab)
    action.wait()
    action.SetText(this.currentPassword, newpass)
    action.SetText(this.newPassword, oldPass)
    action.SetText(this.confirmPassword, oldPass)

    action.wait()
    action.ClickElement(this.changePassword_btn)


    }
}