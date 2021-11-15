import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class

export class VeeAdmin_profileUpdate
{
    //Function for clicking on user manangement tab
    profile_tab = 'span[id="user-name-last-initial"]'
    edit_btn = '.edit'
    lastName = 'input[data-placeholder="Last Name"]'
    firstName = 'input[data-placeholder="First Name"]'
    address1 = 'input[data-placeholder="Address 1 (optional)"]'
    address2 = 'input[data-placeholder="Address 2 (optional)"]'
    zipCode = 'input[data-placeholder="Zipcode"]'
    city = 'input[data-placeholder="City (optional)"]'
    upadte_btn = 'button[class="btn-vm-auth"]'

   

//Function for Profile Update
EditProfileWork(lName,fName,add1,add2,zCode,city1)
{  
    action.ForceEnableElement(this.profile_tab)
    action.wait()
    action.ForceEnableElement(this.edit_btn)
    action.wait()
    action.ClearText(this.lastName)
    action.SetText(this.lastName,lName)
    action.wait()
    action.ClearText(this.firstName)
    action.SetText(this.firstName,fName)
    action.wait()
    action.ClearText(this.address1)
    action.SetText(this.address1,add1)
    action.wait()
    action.ClearText(this.address2)
    action.SetText(this.address2,add2)
    action.wait()
    action.ClearText(this.zipCode)
    action.SetText(this.zipCode,zCode)
    action.wait()
    action.ClearText(this.city)
    action.SetText(this.city,city1)
}
}