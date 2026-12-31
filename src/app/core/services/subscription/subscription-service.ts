import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { BaseResponse } from '../../models/wrappers/base-response';
import { SearchResponse } from '../../models/wrappers/search-response';
import { SubscriptionFeature, SubscriptionPlan } from '../../models/subscription/subscription';

@Service()
export class SubscriptionService {
  #http = inject(HttpClient);
  apiUrl: string = environment.apiUrl + 'subscription/';

  getSubscriptionPlans(params: any): Observable<BaseResponse<SearchResponse<SubscriptionPlan>>> {
    return this.#http.get<BaseResponse<SearchResponse<SubscriptionPlan>>>(this.apiUrl + 'search', { params });
  }

  getSubscriptionPlanById(id: string): Observable<BaseResponse<SubscriptionPlan>> {
    return this.#http.get<BaseResponse<SubscriptionPlan>>(this.apiUrl + 'getbyid/' + id);
  }

  getSubscriptionPlanByIdWithFeature(id: string): Observable<BaseResponse<SubscriptionPlan>> {
    return this.#http.get<BaseResponse<SubscriptionPlan>>(this.apiUrl + 'getbyidwithfeatures/' + id);
  }

  getFeatures(): Observable<BaseResponse<SubscriptionFeature[]>> {
    return this.#http.get<BaseResponse<SubscriptionFeature[]>>(this.apiUrl + 'features');
  }

  createSubscription(plan: Partial<SubscriptionPlan>): Observable<BaseResponse<SubscriptionPlan>> {
    return this.#http.post<BaseResponse<SubscriptionPlan>>(this.apiUrl, plan);
  }

  updateSubscription(id: string, plan: Partial<SubscriptionPlan>): Observable<BaseResponse<null>> {
    return this.#http.put<BaseResponse<null>>(this.apiUrl + id, plan);
  }

  deleteSubscription(id: string): Observable<BaseResponse<null>> {
    return this.#http.delete<BaseResponse<null>>(this.apiUrl + id);
  }
}