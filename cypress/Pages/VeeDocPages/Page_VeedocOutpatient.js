//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_OutpatientPage{

    // Following are the Locators for Outpatient Page
    todaysAppointment_tab = '//div[contains(text(),"Today")]'

    searchAppointment_tab = '//div[contains(text(),"Search")]'

    appointmentHistory_tab = '//div[contains(text(),"History")]'

    unassignedNotes_tab = '//div[contains(text(),"Notes")]'

    quickButton_btn = '.btn-vm-icon'

    refresh_icon = '.icon_vm_refresh'

//


   
    clickonLogoutBtn(){

    action.wait()    
    action.ClickElement(this.Humberger_btn)
    action.ClickElement(this.logoutpage_btn)
         
}

}