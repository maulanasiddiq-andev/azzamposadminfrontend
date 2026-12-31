import { Component, computed, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { NonNullableFormBuilder } from '@angular/forms';
import { LocalStorageService } from '../../../core/services/local-storage-service';
import { SubscriptionService } from '../../../core/services/subscription/subscription-service';
import { ColumnMode } from '@swimlane/ngx-datatable';
import { SearchResponse } from '../../../core/models/wrappers/search-response';
import { SubscriptionPlan } from '../../../core/models/subscription/subscription';
import { SearchParams } from '../../../core/models/filters/search-params';
import { Page } from '../../../shared/datatable/datatable.model';
import { debounceTime } from 'rxjs';
import { SearchBar } from '../../../shared/search-bar/search-bar';
import { Datatable } from '../../../shared/datatable/datatable';
import { StatusBadge } from '../../../shared/status-badge/status-badge';
import { RouterLink } from '@angular/router';

@Component({
  imports: [SearchBar, Datatable, StatusBadge, RouterLink],
  selector: 'app-subscription-list',
  styleUrl: './subscription-list.scss',
  templateUrl: './subscription-list.html',
})
export class SubscriptionList {
  readonly #fb = inject(NonNullableFormBuilder);
  readonly #subscriptionPlanService = inject(SubscriptionService);
  readonly #localStorage = inject(LocalStorageService);

  searchFilterForm = this.#fb.group({
    searchSubscriptionPlan: '',
    showInActive: false,
  });
  
  columnModeDatatable = ColumnMode;
  // roleModulName = RoleModulName;
  subscriptionPlan = signal<SearchResponse<SubscriptionPlan>>(new SearchResponse<SubscriptionPlan>());
  // showFilter = false;

  subscriptionPlanSearchParams = new SearchParams();
  paginationData = signal(new Page(0));

  // PropertiRows
  namaRow = viewChild.required<TemplateRef<any>>('namaRow');
  statusRow = viewChild.required<TemplateRef<any>>('statusRow');
  actionRow = viewChild.required<TemplateRef<any>>('actionRow');

  columnTable = computed(() =>[
    {
      name: "Nama",
      // prop is referring to the properties fetched from the API response
      prop: "nama",
      sortBy: "nama",
      flexGrow: 1,
      cellTemplate: this.namaRow(),
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: false,
      canAutoResize: true,
      search: {
          value: "",
          regex: false
      }
    },
    {
      name: "Deskripsi",
      prop: "deskripsi",
      sortBy: "deskripsi",
      flexGrow: 3,
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      search: {
          value: "",
          regex: false
      }
    },
    {
      name: "Status",
      prop: "recordStatus",
      sortBy: "recordstatus",
      flexGrow: 1,
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: true,
      canAutoResize: true,
      cellTemplate: this.statusRow(),
      search: {
          value: "",
          regex: false
      }
    },
    {
      name: "Aksi",
      prop: "subscriptionPlanId",
      sortBy: "subscriptionPlanId",
      flexGrow: 1,
      searchable: true,
      orderable: false,
      resizeable: false,
      sortable: false,
      canAutoResize: true,
      cellTemplate: this.actionRow(),
      search: {
          value: "",
          regex: false
      }
    },
  ])

  ngOnInit(): void {
    // this.subscriptionPlan = new SearchResponse<SubscriptionPlan>();

    this.subscriptionPlanSearchParams.sortBy = 'nama';

    const jsonSearch = this.#localStorage.getItem('subscriptionPlanSearchParams');

    if (jsonSearch != undefined && jsonSearch != null) {
      this.subscriptionPlanSearchParams = JSON.parse(jsonSearch) as SearchParams;
      if(this.subscriptionPlanSearchParams.recordStatus === 'ActiveInActive'){
        this.searchFilterForm.get('showInActive')?.setValue(true)
      }
    }

    // fix double load. code from ngAfterViewInit().
    this.searchFilterForm.get('searchSubscriptionPlan')?.setValue(this.subscriptionPlanSearchParams.search);
  }

  ngAfterViewInit() {
    this.getSubscriptionPlans();

    this.fC['searchSubscriptionPlan'].valueChanges.pipe(debounceTime(700)).subscribe((value) => {
      this.subscriptionPlanSearchParams.pageIndex = 0;
      this.subscriptionPlanSearchParams.search = this.fC['searchSubscriptionPlan'].value || '';
      this.getSubscriptionPlans();
    });

  //   this.fC['showInActive'].valueChanges.pipe(debounceTime(700)).subscribe((value) => {
  //     this.subscriptionPlanSearchParams.pageIndex = 0;
  //     this.subscriptionPlanSearchParams.recordStatus = RecordStatus.Active;

  //     if (value === true) {
  //       this.subscriptionPlanSearchParams.recordStatus = RecordStatus.ActiveInActive;
  //     }

  //     this.getUsers();

  //   });
  }

  clearSearch(input: HTMLInputElement) {
    this.searchFilterForm.controls.searchSubscriptionPlan.reset(); // back to '' (non-nullable)
    input.focus();
  }

  getSubscriptionPlans() {
    const jsonSearch = JSON.stringify(this.subscriptionPlanSearchParams);
    this.#localStorage.setItem('subscriptionPlanSearchParams', jsonSearch);

    this.#subscriptionPlanService.getSubscriptionPlans(this.subscriptionPlanSearchParams)
      .subscribe((result) => {
        if (result.succeeded) {
          console.log(result.data)
          this.subscriptionPlan.set(result.data);
          this.paginationData.set(new Page(result.data.totalItem, result.data.pageSize, result.data.pageSize, result.data.currentPage));
        }
      });
  }

  onEntriesChange(val){
    this.subscriptionPlanSearchParams.pageSize = val;
    this.getSubscriptionPlans()
  }

  onPaginationChange(val){
    this.subscriptionPlanSearchParams.pageIndex = val;
    this.getSubscriptionPlans();
  }

  onSortColumn({prop, dir}){
    this.subscriptionPlanSearchParams.pageIndex = 0;
    this.subscriptionPlanSearchParams.sortBy = prop;
    this.subscriptionPlanSearchParams.sortDir = dir;
    this.getSubscriptionPlans();
  }

  // // ACTION POPOVER
  // openEditPage(userId: string){
  //   this.router.navigateByUrl(`admin/identity/user/edit/${userId}`)
  // }

  // openEditRolePage(userId: string) {
  //   this.router.navigateByUrl(`admin/identity/user/edit-role/${userId}`);
  // }

  // openConfirmationDeleteDialog(id){
  //   const item = this.user.items.find(item => item.userId === id);
  //   const contentToDelete = [
  //     {
  //         Name: item.username,
  //         Value: item.nama
  //     }];

  //   const dialogRef = this.ngbDialog.open(V2DeleteDialogComponent, {
  //       size: 'md',
  //       centered: true,
  //   });

  //   dialogRef.componentInstance.data = {
  //     title: 'Hapus User',
  //     question: 'Yakin ingin menghapus data ini?',
  //     content: contentToDelete,
  //     ok: true,
  //     btnOn: 'Hapus',
  //     btnOff: 'Kembali'
  //   }

  //   dialogRef.closed.subscribe((result) => {
  //       if (result === true) {
  //           this.deleteUser(id);
  //       }
  //   });
  // }

  // deleteUser(id){
  //   this.userService.deleteUser(id).subscribe(response => {
  //     if (response.succeeded) {
  //       this.getUsers();
  //       this.toastr.success(response.messages[0]);
  //     } else {
  //       this.toastr.error(response.messages[0]);
  //     }
  //   })
  // }

  deleteSubscriptionPlan(plan: SubscriptionPlan) {
    if (!window.confirm(`Yakin ingin menghapus ${plan.nama}?`)) return;

    this.#subscriptionPlanService.deleteSubscription(plan.subscriptionPlanId).subscribe((result) => {
      if (result.succeeded) {
        this.getSubscriptionPlans();
      } else {
        window.alert(result.messages.join('\n'));
      }
    });
  }

  get fC() { return this.searchFilterForm.controls; }

  // openDetail(userId: string): void {
  //   this.router.navigateByUrl('admin/identity/user/detail/' + userId);
  // }
}
