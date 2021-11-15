//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class


export class VeeAdmin_MenusPage{

    // Following are the Locators for Navigating to Menus Page
 
    dashboard_menu = '.icon_vm_dashboard'

    partnersite_menu = '.icon_vm_partner_site'

    facilities_menu = '.icon_vm_hospital'

    specialist_menu = '.icon_vm_specialist'

    user_menu = '.icon_vm_user'

    schedule_menu = '.icon_vm_scheduler'

    analytics_menu = '.icon_vm_reports'

    log_menu = '.icon_vm_log'

    tableausite_menu = '.icon_vm_lab_report'

    workflow_menu = '.icon_vm_document'

    veeclinic_menu = '.icon_vm_clinic'

    rpm_menu = '.icon-vm-lt-rpm16'

    logout_menu = '.icon_vm_logout'

    userProfile = '#profile'

    navigateto_logo = '.nav-logo'
//

   
    navigateToTab(tabname)
    {
    action.wait()
     if(tabname == "partnersite")
     {
         
    action.ClickElement(this.partnersite_menu)


     }

     if(tabname == "facility")
     {
         
    action.ClickElement(this.facilities_menu)


     }

     if(tabname == "user")
     {
         
    action.ClickElement(this.user_menu)


     }

     if(tabname == "speciality")
     {
         
    action.ClickElement(this.specialist_menu)


     }
     if(tabname == "Logout")
     {
         
    action.ForceEnableElement(this.logout_menu)


     }

 
    }

    clickonLogoutBtn() {
        
    
    action.wait()    
    action.ClickElement(this.Humberger_btn)
    action.ClickElement(this.logoutpage_btn)
         
}

}