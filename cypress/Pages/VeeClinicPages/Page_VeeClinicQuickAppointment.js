import {Action_Class} from "../../Actions/Page_Actions"

const action= new Action_Class

export class VeeClinic_QuickAppointment
{
    quickAppointment_btn = '//button[text()=" Quick Appointment "]'
    clickPartnerSite_DD = '//span[text()="Select Partner Site"]'
    sHospital   = '//span[text()=" AAH Hospital "]'
    clickFacility_dd = '//span[text()="Select Facility"]'
    sFacility = '//span[text()=" AA Facility"]'
    clickSpeciality_DD = '//span[text()="Select Specialty *"]'
    sSpeciality = '//span[text()=" Behavioral Health/Psychiatry "]'
    clickSpecialist_DD = '//span[text()="Select Specialist *"]'
    sSpecialist = '//span[text()=" Asghar Bhutto "]'
    click_ccode = '//span[@class= "country-selector-flag flag US"]'
    sccode = '//div[@class= "flag PK"]'
    firstName_feild = '//input[@formcontrolname= "firstName"]'
    lastName_feild = '//input[@formcontrolname= "lastName"]'
    phoneNum_feild = '//input[@type= "tel"]'
    Email_feild = ' //input[@formcontrolname= "email"]'   
    reason_feild = '//textarea[@formcontrolname= "reason"]'
    create_btn = '//span[text()=" Create "]'
    deletepatientList =  '//td[text()=" '
    spacing = ' '
    deletepatientList1=  ' "]//following::button[1]'
    confirm_PatientDelete ='//span[text()=" Yes "]'
    uploadpatientList =  '//td[text()=" '
    uploadpatientList1=  ' "]//following::button[2]//input[@type="file"]'
    viewDocumentList =  '//td[text()=" '
    viewDocumentList1=  ' "]//following::button[3]'
    viewUploadDocument = '//span[text()=" View "]'
    closeViewpop = '//span[text()="X"]'
    deletedocument = '//span[text()=" Delete "]'
    confirm_DocumentDelete ='//span[text()="Yes"]'
    homeClick = '//i[@class= "icon_vm_refresh"]'

    quickAppointment()
    {
    action.ClickElementBy_Xpath(this.quickAppointment_btn)
    action.wait()
    }

//Function for Adding values only in drop-Down
    selectPatnerSiteAndFacility()
    {
    action.SelectmultipleForceDropDownValueWithXpath(this.clickPartnerSite_DD, this.sHospital)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.clickFacility_dd, this.sFacility)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.clickSpeciality_DD, this.sSpeciality)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.clickSpecialist_DD, this.sSpecialist)
    action.wait()
    action.SelectmultipleForceDropDownValueWithXpath(this.click_ccode, this.sccode)
    action.wait()
    }
// function for create quick Appointment  
    insertFormDetails(FirstName,LastName,MNum,Email,Reason)
    {
    action.SetTextBy_Xpath(this.firstName_feild,FirstName)
    action.wait()
    action.SetTextBy_Xpath(this.lastName_feild,LastName)
    action.wait()
    action.SetTextBy_Xpath(this.phoneNum_feild,MNum)
    action.wait()
    action.SetTextBy_Xpath(this.Email_feild,Email)
    action.wait()
    action.SetTextBy_Xpath(this.reason_feild,Reason)
    action.wait()
    action.ClickElementBy_Xpath(this.create_btn)
    action.wait()
    }
    //Function for delete quick appointment 
    deleteQuickPatient(firstname)
    {
    const patient = this.deletepatientList + firstname+ this.deletepatientList1
    action.ForceEnableElementBy_Xpath(patient)
    action.wait()
    action.ClickElementBy_Xpath(this.confirm_PatientDelete)
     }
     //Function for adding space in Xpath 
     newSpace()
    {
        this.spacing
    }
    //Function for click on upload Document
    uploadQuickPatient(firstname,fileName)
    {
        const patient = this.uploadpatientList + firstname+ this.uploadpatientList1
        action.AttachFile_By_Xpath(patient,fileName) 
        action.wait()
    }

    //Function for click on View Button 
    viewDocument(firstname)
    {
        const patient = this.viewDocumentList + firstname+ this.viewDocumentList1
        action.ClickElementBy_Xpath(patient) 
        action.wait()
        action.ClickElementBy_Xpath(this.viewUploadDocument)
    action.wait()
    action.ClickElementBy_Xpath(this.closeViewpop)
    action.wait()
    }
    deleteDocument()
    {
    action.ClickElementBy_Xpath(this.deletedocument)
    action.wait()
    action.ClickElementBy_Xpath(this.confirm_DocumentDelete)
    action.wait()
    action.ForceEnableElementBy_Xpath(this.homeClick)
    action.wait()
    }
}