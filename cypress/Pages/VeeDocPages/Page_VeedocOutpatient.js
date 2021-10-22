//import {ActionClass} from "../WebActions/PageActions" 
import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeDoc_OutpatientPage{

    // Following are the Locators for Outpatient Page

    //Todays appointment tab
    todaysAppointment_tab = '//div[contains(text(),"Today")]'

    quickButton_btn = '.btn-vm-icon'

    refresh_icon = '.icon_vm_refresh'



    // Search Appointment tab
    searchAppointment_tab = '//div[contains(text(),"Search")]'

    chooseStartdate = 'input[data-placeholder="Choose start date"]'

    startdateCalender = '//div[text()=" '

    startdateCalender1 = ' "]'

    chooseEnddate = 'input[data-placeholder="Choose end date"]'

    enddateCalender = '//div[text()=" '

    enddateCalender1 = ' "]'

    patientFirstname = 'input[data-placeholder="Patient First Name"]'

    patientLastname = 'input[data-placeholder="Patient Last Name"]'

    reset = '//span[contains(text(),"reset")]'

    


    // Search Appointment tab
    appointmenthistory_tab = '//div[contains(text(),"History")]'

    last7days = '//span[contains(text(),"7 Days")]'

    last30days = '//span[contains(text(),"30 Days")]'

    last12months = '//span[contains(text(),"12 Months")]'

    search = 'input[placeholder="Search"]'

    //Unassigned notes tab
    unassignedNotes_tab = '//div[contains(text(),"Notes")]'


    getDatecolumn = 'table[class="table"]>tr td:nth-child(3)'

    getNamecolumn = 'table[class="table"]>tr td:nth-child(4)'

    checkIspresence = 'table[class="table"]'


    //   Click on Add Appointment Button
    quickAppointment(){

    action.wait()    
    action.ClickElement(this.quickButton_btn)
    
         
    }

    //   Click on Add Appointment Button
    refreshAppointment(){

        action.wait()    
        action.ClickElement(this.refresh_icon)
        action.wait()
            
    }

    //   Click on Add Appointment Button

    searchAppointment(today, patientname){

        action.ClickElementBy_Xpath(this.searchAppointment_tab)
        action.wait()    
        action.ClickElement(this.chooseStartdate) 
        action.ClickElementBy_Xpath(this.startdateCalender + today + this.startdateCalender1)
        action.wait()
        action.ClickElement(this.chooseEnddate)
        action.ClickElementBy_Xpath(this.enddateCalender + today + this.enddateCalender1)

        action.SetText(this.patientFirstname , patientname)

        action.TabClick(this.patientLastname)

            
    }

}