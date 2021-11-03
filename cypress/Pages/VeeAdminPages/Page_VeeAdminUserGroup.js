<<<<<<< Updated upstream
=======
import { afterEach } from "mocha"
>>>>>>> Stashed changes
import {Action_Class} from "../../Actions/Page_Actions"


const action= new Action_Class

<<<<<<< Updated upstream
export class VeeAdmin_UserGroup
{
    //Function for clicking on user manangement tab
    userManagement_tab = 'div[aria-posinset="4"]'
=======
export class VeeAdmin_UserGroup{

    rolemanagement_tab = 'div[aria-posinset="2"]'
>>>>>>> Stashed changes
    addNewGroup_btn = ' //span[contains(text(), " Add Group ")]'
    groupName_Feilds = 'input[data-placeholder= "Group Name"]'
    save_btn ='//span[contains(text(),"Save")]'   
    groupList =  '//li[text()=" '
    groupList1=  ' "]'
    supportGroup_checkbox = '//input[@id="mat-checkbox-1-input"]'
    addMember_btn = '//span[contains(text(),"Add Members")]'
<<<<<<< Updated upstream
    searchMemberfilter = '//input[@data-placeholder = "Filter"]'
    checkOnMember = '//input[@class="mat-checkbox-input cdk-visually-hidden"]'
    AssertWith = '//td[contains(text(),"qaguy786@gmail.com")]'
   
//Function for clicking on user manangement tab
UserGroup_tab()
{  
    action.ClickElement(this.userManagement_tab)
    action.wait()
}

//Function for clicking on add group button
addGroup()
{
    action.ClickElementBy_Xpath(this.addNewGroup_btn)
    action.wait()
}

//Function for Insert Group
insertGroup(groupnum)
{
   
    action.SetText(this.groupName_Feilds, groupnum)
    action.wait()
    action.ClickElementBy_Xpath(this.save_btn)

}


//Function for check on Support group
supportCheck()
{
   
    action.ForceEnableElementBy_Xpath(this.supportGroup_checkbox)
    action.wait()
}

 //Function for clicking on added added
 newAddedgroup(groupName)
  {
    const group = this.groupList + groupName + this.groupList1
    action.ClickElementBy_Xpath(group)
    action.wait()
   }
   
//Function for clicking on on add member button
addMember()
{
   action.ClickElementBy_Xpath(this.addMember_btn)
   action.wait()
}

//Function for searching member
searchMember(memberId)
{
    action.SetTextBy_Xpath(this.searchMemberfilter,memberId)
   
    action.wait()
}

//Function for searching member
selectMember()
{
    
    action.ForceEnableElementBy_Xpath(this.checkOnMember)
    action.wait()
    action.ClickElementBy_Xpath(this.save_btn)
    action.wait()
}
=======
    searchMemberfilter = '//span[contains(text(),"Filter")]'
    saveMember= '//span[contains(text(),"Save")]'
    add_Btn = '//span[text() = "Add"]'
    permissionName ='//td[text() = "View Specialist Schedule"]'
    GridEmpty = '//*[text() = " No permission added "]'
>>>>>>> Stashed changes
}