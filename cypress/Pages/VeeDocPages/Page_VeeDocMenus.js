//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_MenusPage{


    // Following are the Locators for Menu Navigation Pages
    //Inpatient Menu
    inpatient_menu = '.icon_vm_inpatient'
    sessionHistory_tab = '//div[contains(text(),"History")]'

    //Outpatient Menu
    outpatient_menu = '.icon_vm_outpatient'
    searchAppointment_tab = '//div[contains(text(),"Search")]'

    //Group Visit Menu
    groupvisit_menu = '.icon-vm-lt-group'
    group_tab = '//div[contains(text(),"Group")]'

    //RPM Menu
    rpm_menu = '.icon-vm-lt-rpm16'
    alert_tab = '//div[contains(text(),"Alerts")]'

    //Message Menu
    messages_menu = '.icon_vm_chat'
    chat_tab = '//div[contains(text(),"Chats")]'

    //Schedule Menu
    schedule_menu = '.icon_vm_scheduler'
    inpatient_tab = '//div[contains(text(),"Inpatient")]'

    //Endpoint Menu
    endpoints_menu = '.icon_vm_endpoints'
    all_tab = '//div[contains(text(),"All")]'

    //Radiology Menu
    radiology_menu = '.icon_vm_raiology'
    request_tab = '//div[contains(text(),"Request")]'

    //Logout Menu
    logout_menu = '.icon_vm_logout'
//


   
    navigateToTab(tabname)
    {
    action.wait()
    if(tabname == "Inpatient")
    {
        
    action.ClickElement(this.inpatient_menu)


    }

    if(tabname == "Outpatient")
    {
        
    action.ClickElement(this.outpatient_menu)


    }

    if(tabname == "Groupsession")
    {
        
    action.ClickElement(this.groupvisit_menu)


    }

    if(tabname == "RPM")
    {
        
    action.ClickElement(this.rpm_menu)


    }

    if(tabname == "Message")
    {
        
    action.ClickElement(this.messages_menu)


    }

    if(tabname == "Schedule")
    {
        
    action.ClickElement(this.schedule_menu)


    }

    if(tabname == "Endpoint")
    {
        
    action.ClickElement(this.endpoints_menu)


    }

    if(tabname == "Radiology")
    {
        
    action.ClickElement(this.radiology_menu)


    }

    if(tabname == "Logout")
    {
        
    action.ClickElement(this.logout_menu)


    }

    }

    clickonLogoutBtn(){

    action.wait()    
    action.ClickElement(this.Humberger_btn)
    action.ClickElement(this.logoutpage_btn)
         
}

}